from PIL import Image

def remove_white_background(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()
    
    new_data = []
    # Smooth thresholding for white background
    for item in datas:
        r, g, b, a = item
        # If all channels are very bright / white
        min_c = min(r, g, b)
        if min_c >= 245:
            # Completely transparent
            new_data.append((r, g, b, 0))
        elif min_c > 220:
            # Soft feathered edge
            alpha = int((245 - min_c) / (245 - 220) * 255)
            new_data.append((r, g, b, alpha))
        else:
            new_data.append((r, g, b, 255))
            
    img.putdata(new_data)
    img.save(output_path, "PNG")
    print(f"Saved pure PIL transparent PNG to {output_path}")

if __name__ == "__main__":
    src_img = r"C:\Users\EDGAR R BLANCO A\OneDrive\Escritorio\keeleleek\public\images\blog-hero-travel.jpg"
    out_public = r"C:\Users\EDGAR R BLANCO A\OneDrive\Escritorio\keeleleek\public\images\blog-hero-travel.png"
    out_src = r"C:\Users\EDGAR R BLANCO A\OneDrive\Escritorio\keeleleek\src\assets\images\blog-hero-travel.png"
    
    remove_white_background(src_img, out_public)
    remove_white_background(src_img, out_src)
