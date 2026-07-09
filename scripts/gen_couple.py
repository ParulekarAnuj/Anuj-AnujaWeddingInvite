"""One-off script to generate the illustrated Indian bride & groom image for the
"Our Story" section using Gemini Nano Banana via emergentintegrations.
Run once: `python /app/scripts/gen_couple.py`
"""
import asyncio
import base64
import os
from pathlib import Path

from dotenv import load_dotenv
from emergentintegrations.llm.chat import LlmChat, UserMessage

load_dotenv(Path(__file__).parent.parent / "backend" / ".env")

OUT = Path("/app/frontend/public/generated/couple.png")
OUT.parent.mkdir(parents=True, exist_ok=True)


async def main():
    api_key = os.getenv("EMERGENT_LLM_KEY")
    assert api_key, "EMERGENT_LLM_KEY missing"

    chat = LlmChat(
        api_key=api_key,
        session_id="anuj-anuja-couple-illustration",
        system_message="You are an illustrator creating warm, elegant wedding invitation artwork.",
    )
    chat.with_model("gemini", "gemini-3.1-flash-image-preview").with_params(
        modalities=["image", "text"]
    )

    prompt = (
        "A soft, elegant illustrated portrait of a traditional Indian wedding couple "
        "standing side by side, hand in hand. The bride wears a rich maroon and gold "
        "Maharashtrian nauvari-style saree with intricate zari embroidery, a nath (nose ring), "
        "traditional gold jewellery, a green chuda, and mogra flowers braided into her hair. "
        "The groom wears a cream-and-gold sherwani with a maroon dupatta, a Maharashtrian "
        "pheta (turban) with a sehra, and a mala. Warm ivory & cream background with a subtle "
        "floral border. Watercolor + line-art illustration style, flat colors with delicate "
        "gold outlines, wedding-invitation aesthetic. Full-length view, faces gentle and joyful, "
        "no text, portrait orientation."
    )

    msg = UserMessage(text=prompt)
    text, images = await chat.send_message_multimodal_response(msg)
    print("Text response length:", len(text or ""))
    if not images:
        print("No image returned")
        return
    img = images[0]
    print("Mime:", img.get("mime_type"))
    data = base64.b64decode(img["data"])
    OUT.write_bytes(data)
    print(f"Saved -> {OUT} ({len(data)} bytes)")


if __name__ == "__main__":
    asyncio.run(main())
