import sys
from rembg import remove
from PIL import Image

def main():
    if len(sys.argv) != 3:
        print("Usage: python remove_bg.py <input> <output>")
        sys.exit(1)
        
    input_path = sys.argv[1]
    output_path = sys.argv[2]
    
    try:
        print(f"Loading image {input_path}...")
        input_image = Image.open(input_path)
        print("Removing background...")
        output_image = remove(input_image)
        print(f"Saving to {output_path}...")
        output_image.save(output_path)
        print("Success!")
    except Exception as e:
        print(f"Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
