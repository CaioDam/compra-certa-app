from hashlib import sha256
from urllib.parse import quote_plus


LOJAS = (
    ("KaBuM!", "https://www.kabum.com.br/busca/{}"),
    ("Amazon Brasil", "https://www.amazon.com.br/s?k={}"),
    ("Mercado Livre", "https://lista.mercadolivre.com.br/{}"),
)

PRODUTOS_SIMULADOS = (
    {
        "id": "processador-ryzen-7800x3d",
        "name": "AMD Ryzen 7 7800X3D",
        "category": "Processador",
        "description": "Processador para desktop com preços de demonstração.",
        "product_url": "https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-7-7800x3d.html",
        "image_url": "https://live.staticflickr.com/4468/37962336546_52baba3da3_b.jpg",
        "image_title": "Astaroth: The Processor",
        "image_credit": "bwDraco",
        "image_license": "CC BY-SA 2.0",
        "image_license_url": "https://creativecommons.org/licenses/by-sa/2.0/",
        "image_source_url": "https://www.flickr.com/photos/57993471@N06/37962336546",
    },
    {
        "id": "placa-video-rtx-4060",
        "name": "GeForce RTX 4060 8 GB",
        "category": "Placa de vídeo",
        "description": "Placa de vídeo com preços de demonstração.",
        "product_url": "https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4060-4060ti/",
        "image_url": "https://live.staticflickr.com/3558/3570060270_c3006717c3_b.jpg",
        "image_title": "Sapphire ATI Radeon HD 4550 GPU",
        "image_credit": "William Hook",
        "image_license": "CC BY-SA 2.0",
        "image_license_url": "https://creativecommons.org/licenses/by-sa/2.0/",
        "image_source_url": "https://www.flickr.com/photos/83542829@N00/3570060270",
    },
    {
        "id": "ssd-nvme-1tb",
        "name": "Kingston NV2 SSD NVMe 1 TB",
        "category": "SSD",
        "description": "Armazenamento NVMe Kingston com preços de demonstração.",
        "product_url": "https://www.kingston.com/en/ssd/nv2-nvme-pcie-ssd",
        "image_url": "https://upload.wikimedia.org/wikipedia/commons/3/30/Odroid_M1_with_SATA_mount_cablekit_with_Samsung_SATA_SSD_drive.jpg",
        "image_title": "Odroid M1 with SATA mount cablekit with Samsung SATA SSD drive",
        "image_credit": "Hardkernel company for Odroid Wiki",
        "image_license": "CC BY-SA 4.0",
        "image_license_url": "https://creativecommons.org/licenses/by-sa/4.0/",
        "image_source_url": "https://commons.wikimedia.org/w/index.php?curid=127302027",
    },
    {
        "id": "memoria-ddr5-32gb",
        "name": "Corsair Vengeance DDR5 32 GB (2 x 16 GB)",
        "category": "Memória RAM",
        "description": "Kit de memória Corsair com preços de demonstração.",
        "product_url": "https://www.corsair.com/us/en/p/memory/cmk32gx5m2b6000c36/vengeance-32gb-2x16gb-ddr5-dram-6000mt-s-c36-memory-kit-black-cmk32gx5m2b6000c36",
        "image_url": "https://live.staticflickr.com/3141/2915859538_dcc362181f_b.jpg",
        "image_title": "Getting some RAM installed",
        "image_credit": "Daniel Dionne",
        "image_license": "CC BY-SA 2.0",
        "image_license_url": "https://creativecommons.org/licenses/by-sa/2.0/",
        "image_source_url": "https://www.flickr.com/photos/30352243@N00/2915859538",
    },
    {
        "id": "celular-samsung-galaxy-s24-fe",
        "name": "Samsung Galaxy S24 FE",
        "category": "Celular",
        "description": "Smartphone Samsung com preços de demonstração.",
        "product_url": "https://www.samsung.com/us/smartphones/galaxy-s24-fe/",
        "image_url": "https://live.staticflickr.com/948/27975449878_b810f7c646_b.jpg",
        "image_title": "Laptop and smartphone on table",
        "image_credit": "Bestpicko",
        "image_license": "CC BY 2.0",
        "image_license_url": "https://creativecommons.org/licenses/by/2.0/",
        "image_source_url": "https://www.flickr.com/photos/157089461@N07/27975449878",
    },
    {
        "id": "notebook-lenovo-ideapad-slim-5",
        "name": "Lenovo IdeaPad Slim 5 16 (AMD)",
        "category": "Notebook",
        "description": "Notebook Lenovo para trabalho e estudo, com preços de demonstração.",
        "product_url": "https://www.lenovo.com/us/en/p/laptops/ideapad/ideapad-500/ideapad-slim-5-gen-8-(16-inch-amd)/len101i0081",
        "image_url": "https://live.staticflickr.com/65535/47571408752_f0d4b48539_b.jpg",
        "image_title": "Turned off laptop computer on desk beside lamp",
        "image_credit": "John Beans",
        "image_license": "CC BY 2.0",
        "image_license_url": "https://creativecommons.org/licenses/by/2.0/",
        "image_source_url": "https://www.flickr.com/photos/147592390@N06/47571408752",
    },
    {
        "id": "monitor-lg-ultragear-24gn60r",
        "name": "Monitor LG UltraGear 24GN60R-B",
        "category": "Monitor",
        "description": "Monitor gamer LG de 24 polegadas com preços de demonstração.",
        "product_url": "https://www.lg.com/br/monitores/monitores-ultragear/24gn60r-b/",
        "image_url": "https://live.staticflickr.com/3293/3126952638_de8f1c04d0_b.jpg",
        "image_title": "New computer / monitor setup",
        "image_credit": "hodgers",
        "image_license": "CC BY-SA 2.0",
        "image_license_url": "https://creativecommons.org/licenses/by-sa/2.0/",
        "image_source_url": "https://www.flickr.com/photos/35468147887@N01/3126952638",
    },
    {
        "id": "mouse-logitech-g305",
        "name": "Mouse Logitech G305 LIGHTSPEED",
        "category": "Mouse",
        "description": "Mouse sem fio Logitech para jogos com preços de demonstração.",
        "product_url": "https://www.logitechg.com/pt-br/shop/p/g305-lightspeed-wireless-gaming-mouse",
        "image_url": "https://live.staticflickr.com/1125/1408755246_04496427ef_b.jpg",
        "image_title": "The almighty mouse",
        "image_credit": "lastquest",
        "image_license": "CC BY-SA 2.0",
        "image_license_url": "https://creativecommons.org/licenses/by-sa/2.0/",
        "image_source_url": "https://www.flickr.com/photos/7631229@N02/1408755246",
    },
)


def gerar_ofertas_simuladas(query):
    digest = sha256(query.casefold().encode("utf-8")).digest()
    preco_base_centavos = 50000 + int.from_bytes(digest[:4], "big") % 1000000
    diferencas = (
        0,
        200 + int.from_bytes(digest[4:6], "big") % 1801,
        400 + int.from_bytes(digest[6:8], "big") % 3601,
    )
    deslocamento = digest[8] % len(LOJAS)
    termo = quote_plus(query)

    ofertas = [
        {
            "store": nome,
            "price_cents": preco_base_centavos + diferencas[indice],
            "url": url.format(termo),
        }
        for indice, (nome, url) in enumerate(LOJAS[deslocamento:] + LOJAS[:deslocamento])
    ]
    ofertas.sort(key=lambda oferta: oferta["price_cents"])
    melhor_oferta = ofertas[0]
    economia_centavos = ofertas[-1]["price_cents"] - melhor_oferta["price_cents"]

    for oferta in ofertas:
        centavos = oferta.pop("price_cents")
        oferta["price"] = f"{centavos // 100}.{centavos % 100:02d}"

    return {
        "simulated": True,
        "best_offer": melhor_oferta,
        "savings": f"{economia_centavos // 100}.{economia_centavos % 100:02d}",
        "offers": ofertas,
    }


def listar_produtos_simulados():
    return [
        {**produto, **gerar_ofertas_simuladas(produto["name"])}
        for produto in PRODUTOS_SIMULADOS
    ]
