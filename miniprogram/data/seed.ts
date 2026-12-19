import { Ingredient, Category } from "./types"

export const ingredients: Ingredient[] = [
  {
    "_id": "niacinamide",
    "name": "烟酰胺",
    "english": "Niacinamide",
    "inci": "NIACINAMIDE",
    "aliases": [
      "Nicotinamide",
      "维生素B3"
    ],
    "cas": "98-92-0",
    "formula": "C6H6N2O",
    "chemical": "亲水性维生素B3衍生物；分子量 122.12 g/mol（PubChem）；XLogP -0.4（计算值）",
    "efficacy": "改善色素沉着、皮肤屏障相关研究",
    "mechanism": "综述讨论了PARP-1及NF-κB相关机制。",
    "delivery": "亲水性；递送与生物利用度需结合配方评估。",
    "products": [],
    "stage": "人体研究",
    "classifications": [
      {
        "track": "美白提亮",
        "level1": "黑色素调控",
        "level2": "色素沉着"
      },
      {
        "track": "屏障修护",
        "level1": "皮肤屏障",
        "level2": "屏障功能"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 24993939",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24993939/",
        "kind": "文献"
      },
      {
        "title": "PubMed · PMID 38722460",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38722460/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 936",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/936",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|人体研究",
      "屏障修护",
      "屏障修护|人体研究",
      "屏障修护|皮肤屏障",
      "屏障修护|皮肤屏障|人体研究",
      "屏障修护|皮肤屏障|屏障功能",
      "屏障修护|皮肤屏障|屏障功能|人体研究",
      "美白提亮",
      "美白提亮|人体研究",
      "美白提亮|黑色素调控",
      "美白提亮|黑色素调控|人体研究",
      "美白提亮|黑色素调控|色素沉着",
      "美白提亮|黑色素调控|色素沉着|人体研究"
    ],
    "searchText": "烟酰胺 niacinamide niacinamide 98-92-0 c6h6n2o 改善色素沉着、皮肤屏障相关研究 综述讨论了parp-1及nf-κb相关机制。 nicotinamide 维生素b3 美白提亮|黑色素调控|色素沉着 屏障修护|皮肤屏障|屏障功能"
  },
  {
    "_id": "retinol",
    "name": "视黄醇",
    "english": "Retinol",
    "inci": "RETINOL",
    "aliases": [
      "维A醇"
    ],
    "cas": "68-26-8",
    "formula": "C20H30O",
    "chemical": "脂溶性维生素A衍生物；分子量 286.5 g/mol（PubChem）；XLogP 5.7（计算值）",
    "efficacy": "光老化及细纹研究",
    "mechanism": "",
    "delivery": "稳定性和吸收需结合配方验证。",
    "products": [],
    "stage": "人体研究",
    "classifications": [
      {
        "track": "抗衰老",
        "level1": "光老化",
        "level2": "皮肤更新"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 37169404",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37169404/",
        "kind": "文献"
      },
      {
        "title": "PubMed · PMID 38758222",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38758222/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 445354",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/445354",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|人体研究",
      "抗衰老",
      "抗衰老|人体研究",
      "抗衰老|光老化",
      "抗衰老|光老化|人体研究",
      "抗衰老|光老化|皮肤更新",
      "抗衰老|光老化|皮肤更新|人体研究"
    ],
    "searchText": "视黄醇 retinol retinol 68-26-8 c20h30o 光老化及细纹研究  维a醇 抗衰老|光老化|皮肤更新"
  },
  {
    "_id": "ascorbic-acid",
    "name": "抗坏血酸",
    "english": "Ascorbic Acid",
    "inci": "ASCORBIC ACID",
    "aliases": [
      "维生素C",
      "Vitamin C",
      "L-Ascorbic Acid"
    ],
    "cas": "50-81-7",
    "formula": "C6H8O6",
    "chemical": "水溶性维生素C；分子量 176.12 g/mol（PubChem）；XLogP -1.6（计算值）",
    "efficacy": "色素沉着及光老化研究",
    "mechanism": "与胶原蛋白生成调节有关。",
    "delivery": "具体稳定性与皮肤递送需按配方评估。",
    "products": [
      {
        "brand": "SkinCeuticals",
        "name": "C E Ferulic",
        "application": "品牌页面列出 15% L-抗坏血酸",
        "url": "https://www.skinceuticals.com/vitamin-c-antioxidant-serums"
      }
    ],
    "stage": "商业化应用",
    "classifications": [
      {
        "track": "美白提亮",
        "level1": "黑色素调控",
        "level2": "色素沉着"
      },
      {
        "track": "抗衰老",
        "level1": "细胞外基质",
        "level2": "胶原蛋白"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 37128827",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37128827/",
        "kind": "文献"
      },
      {
        "title": "PubMed · PMID 37169404",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37169404/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 54670067",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/54670067",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|商业化应用",
      "抗衰老",
      "抗衰老|商业化应用",
      "抗衰老|细胞外基质",
      "抗衰老|细胞外基质|商业化应用",
      "抗衰老|细胞外基质|胶原蛋白",
      "抗衰老|细胞外基质|胶原蛋白|商业化应用",
      "美白提亮",
      "美白提亮|商业化应用",
      "美白提亮|黑色素调控",
      "美白提亮|黑色素调控|商业化应用",
      "美白提亮|黑色素调控|色素沉着",
      "美白提亮|黑色素调控|色素沉着|商业化应用"
    ],
    "searchText": "抗坏血酸 ascorbic acid ascorbic acid 50-81-7 c6h8o6 色素沉着及光老化研究 与胶原蛋白生成调节有关。 维生素c vitamin c l-ascorbic acid 美白提亮|黑色素调控|色素沉着 抗衰老|细胞外基质|胶原蛋白"
  },
  {
    "_id": "azelaic-acid",
    "name": "壬二酸",
    "english": "Azelaic Acid",
    "inci": "AZELAIC ACID",
    "aliases": [],
    "cas": "123-99-9",
    "formula": "C9H16O4",
    "chemical": "二羧酸；分子量 188.22 g/mol（PubChem）；XLogP 1.6（计算值）",
    "efficacy": "痘痘和色素沉着相关研究",
    "mechanism": "",
    "delivery": "",
    "products": [],
    "stage": "研究综述",
    "classifications": [
      {
        "track": "控油祛痘",
        "level1": "皮脂与痘痘",
        "level2": "痘痘相关研究"
      },
      {
        "track": "美白提亮",
        "level1": "黑色素调控",
        "level2": "色素沉着"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 40233838",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40233838/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 2266",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/2266",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|研究综述",
      "控油祛痘",
      "控油祛痘|皮脂与痘痘",
      "控油祛痘|皮脂与痘痘|痘痘相关研究",
      "控油祛痘|皮脂与痘痘|痘痘相关研究|研究综述",
      "控油祛痘|皮脂与痘痘|研究综述",
      "控油祛痘|研究综述",
      "美白提亮",
      "美白提亮|研究综述",
      "美白提亮|黑色素调控",
      "美白提亮|黑色素调控|研究综述",
      "美白提亮|黑色素调控|色素沉着",
      "美白提亮|黑色素调控|色素沉着|研究综述"
    ],
    "searchText": "壬二酸 azelaic acid azelaic acid 123-99-9 c9h16o4 痘痘和色素沉着相关研究  控油祛痘|皮脂与痘痘|痘痘相关研究 美白提亮|黑色素调控|色素沉着"
  },
  {
    "_id": "glycolic-acid",
    "name": "羟基乙酸",
    "english": "Glycolic Acid",
    "inci": "GLYCOLIC ACID",
    "aliases": [],
    "cas": "79-14-1",
    "formula": "C2H4O3",
    "chemical": "α-羟基酸；分子量 76.05 g/mol（PubChem）；XLogP -1.1（计算值）",
    "efficacy": "色素沉着及痘痘相关研究",
    "mechanism": "",
    "delivery": "",
    "products": [],
    "stage": "研究综述",
    "classifications": [
      {
        "track": "美白提亮",
        "level1": "皮肤更新",
        "level2": "角质更新"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 40233838",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40233838/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 757",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/757",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|研究综述",
      "美白提亮",
      "美白提亮|皮肤更新",
      "美白提亮|皮肤更新|研究综述",
      "美白提亮|皮肤更新|角质更新",
      "美白提亮|皮肤更新|角质更新|研究综述",
      "美白提亮|研究综述"
    ],
    "searchText": "羟基乙酸 glycolic acid glycolic acid 79-14-1 c2h4o3 色素沉着及痘痘相关研究  美白提亮|皮肤更新|角质更新"
  },
  {
    "_id": "salicylic-acid",
    "name": "水杨酸",
    "english": "Salicylic Acid",
    "inci": "SALICYLIC ACID",
    "aliases": [],
    "cas": "69-72-7",
    "formula": "C7H6O3",
    "chemical": "芳香族羟基酸；分子量 138.12 g/mol（PubChem）；XLogP 2.3（计算值）",
    "efficacy": "痘痘和油性皮肤相关研究",
    "mechanism": "",
    "delivery": "",
    "products": [],
    "stage": "研究综述",
    "classifications": [
      {
        "track": "控油祛痘",
        "level1": "皮脂与痘痘",
        "level2": "痘痘相关研究"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 40233838",
        "url": "https://pubmed.ncbi.nlm.nih.gov/40233838/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 338",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/338",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|研究综述",
      "控油祛痘",
      "控油祛痘|皮脂与痘痘",
      "控油祛痘|皮脂与痘痘|痘痘相关研究",
      "控油祛痘|皮脂与痘痘|痘痘相关研究|研究综述",
      "控油祛痘|皮脂与痘痘|研究综述",
      "控油祛痘|研究综述"
    ],
    "searchText": "水杨酸 salicylic acid salicylic acid 69-72-7 c7h6o3 痘痘和油性皮肤相关研究  控油祛痘|皮脂与痘痘|痘痘相关研究"
  },
  {
    "_id": "bakuchiol",
    "name": "补骨脂酚",
    "english": "Bakuchiol",
    "inci": "BAKUCHIOL",
    "aliases": [],
    "cas": "10309-37-2",
    "formula": "C18H24O",
    "chemical": "酚类化合物；分子量 256.4 g/mol（PubChem）；XLogP 6.1（计算值）",
    "efficacy": "皮肤抗衰老相关研究",
    "mechanism": "",
    "delivery": "",
    "products": [],
    "stage": "人体研究",
    "classifications": [
      {
        "track": "抗衰老",
        "level1": "光老化",
        "level2": "皮肤更新"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 38758222",
        "url": "https://pubmed.ncbi.nlm.nih.gov/38758222/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 5468522",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/5468522",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|人体研究",
      "抗衰老",
      "抗衰老|人体研究",
      "抗衰老|光老化",
      "抗衰老|光老化|人体研究",
      "抗衰老|光老化|皮肤更新",
      "抗衰老|光老化|皮肤更新|人体研究"
    ],
    "searchText": "补骨脂酚 bakuchiol bakuchiol 10309-37-2 c18h24o 皮肤抗衰老相关研究  抗衰老|光老化|皮肤更新"
  },
  {
    "_id": "hyaluronic-acid",
    "name": "透明质酸",
    "english": "Hyaluronic Acid",
    "inci": "HYALURONIC ACID",
    "aliases": [],
    "cas": "9004-61-9",
    "formula": null,
    "chemical": "糖胺聚糖；分子量随聚合度变化",
    "efficacy": "保湿及皮肤稳态相关研究",
    "mechanism": "具有结构及信号相关功能。",
    "delivery": "需记录实际分子量区间及衍生形式。",
    "products": [
      {
        "brand": "CeraVe",
        "name": "Moisturizing Cream",
        "application": "品牌页面列出透明质酸",
        "url": "https://africa.cerave.com/en/sitecore/content/loreal/brandsites/cerave/americas/us/home/skincare/moisturizers/moisturizing-cream"
      }
    ],
    "stage": "商业化应用",
    "classifications": [
      {
        "track": "保湿",
        "level1": "水分调节",
        "level2": "保湿功能"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 41463312",
        "url": "https://pubmed.ncbi.nlm.nih.gov/41463312/",
        "kind": "文献"
      },
      {
        "title": "PubChem · 化学身份检索",
        "url": "https://pubchem.ncbi.nlm.nih.gov/#query=Hyaluronic%20Acid",
        "kind": "检索入口"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|商业化应用",
      "保湿",
      "保湿|商业化应用",
      "保湿|水分调节",
      "保湿|水分调节|保湿功能",
      "保湿|水分调节|保湿功能|商业化应用",
      "保湿|水分调节|商业化应用"
    ],
    "searchText": "透明质酸 hyaluronic acid hyaluronic acid 9004-61-9  保湿及皮肤稳态相关研究 具有结构及信号相关功能。 保湿|水分调节|保湿功能"
  },
  {
    "_id": "ectoin",
    "name": "依克多因",
    "english": "Ectoin",
    "inci": "ECTOIN",
    "aliases": [],
    "cas": "96702-03-3",
    "formula": "C6H10N2O2",
    "chemical": "分子量 142.16 g/mol（PubChem）；XLogP -0.8（计算值）",
    "efficacy": "保湿与屏障功能研究",
    "mechanism": "两性离子溶质与水分子相互作用，可能有助于维持膜结构。",
    "delivery": "文献报道含依克多因的水包油乳液；应验证具体配方。",
    "products": [],
    "stage": "人体研究",
    "classifications": [
      {
        "track": "屏障修护",
        "level1": "皮肤屏障",
        "level2": "屏障功能"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 18691511",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18691511/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 126041",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/126041",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|人体研究",
      "屏障修护",
      "屏障修护|人体研究",
      "屏障修护|皮肤屏障",
      "屏障修护|皮肤屏障|人体研究",
      "屏障修护|皮肤屏障|屏障功能",
      "屏障修护|皮肤屏障|屏障功能|人体研究"
    ],
    "searchText": "依克多因 ectoin ectoin 96702-03-3 c6h10n2o2 保湿与屏障功能研究 两性离子溶质与水分子相互作用，可能有助于维持膜结构。 屏障修护|皮肤屏障|屏障功能"
  },
  {
    "_id": "panthenol",
    "name": "泛醇",
    "english": "Panthenol",
    "inci": "PANTHENOL",
    "aliases": [],
    "cas": "81-13-0",
    "formula": "C9H19NO4",
    "chemical": "分子量 205.25 g/mol（PubChem）；XLogP -0.9（计算值）",
    "efficacy": "干燥皮肤与屏障护理研究",
    "mechanism": "",
    "delivery": "需区分泛醇立体异构体与具体配方。",
    "products": [],
    "stage": "研究综述",
    "classifications": [
      {
        "track": "屏障修护",
        "level1": "皮肤屏障",
        "level2": "屏障功能"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 31738016",
        "url": "https://pubmed.ncbi.nlm.nih.gov/31738016/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 4678",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/4678",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|研究综述",
      "屏障修护",
      "屏障修护|皮肤屏障",
      "屏障修护|皮肤屏障|屏障功能",
      "屏障修护|皮肤屏障|屏障功能|研究综述",
      "屏障修护|皮肤屏障|研究综述",
      "屏障修护|研究综述"
    ],
    "searchText": "泛醇 panthenol panthenol 81-13-0 c9h19no4 干燥皮肤与屏障护理研究  屏障修护|皮肤屏障|屏障功能"
  },
  {
    "_id": "glycerin",
    "name": "甘油",
    "english": "Glycerin",
    "inci": "GLYCERIN",
    "aliases": [],
    "cas": "56-81-5",
    "formula": "C3H8O3",
    "chemical": "分子量 92.09 g/mol（PubChem）；XLogP -1.8（计算值）",
    "efficacy": "增加角质层水合",
    "mechanism": "保湿剂；人体研究观察到皮肤水合提高。",
    "delivery": "配方含水量和水活度影响水合与渗透。",
    "products": [
      {
        "brand": "CeraVe",
        "name": "Moisturizing Cream",
        "application": "品牌页面成分表列出甘油",
        "url": "https://africa.cerave.com/en/sitecore/content/loreal/brandsites/cerave/americas/us/home/skincare/moisturizers/moisturizing-cream"
      }
    ],
    "stage": "商业化应用",
    "classifications": [
      {
        "track": "保湿",
        "level1": "水分调节",
        "level2": "保湿功能"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 18498456",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18498456/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 753",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/753",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|商业化应用",
      "保湿",
      "保湿|商业化应用",
      "保湿|水分调节",
      "保湿|水分调节|保湿功能",
      "保湿|水分调节|保湿功能|商业化应用",
      "保湿|水分调节|商业化应用"
    ],
    "searchText": "甘油 glycerin glycerin 56-81-5 c3h8o3 增加角质层水合 保湿剂；人体研究观察到皮肤水合提高。 保湿|水分调节|保湿功能"
  },
  {
    "_id": "urea",
    "name": "尿素",
    "english": "Urea",
    "inci": "UREA",
    "aliases": [],
    "cas": "57-13-6",
    "formula": "CH4N2O",
    "chemical": "分子量 60.056 g/mol（PubChem）；XLogP -1.4（计算值）",
    "efficacy": "角质层水合研究",
    "mechanism": "低分子量保湿剂。",
    "delivery": "人体研究显示配方水活度会影响角质层水合及通透性。",
    "products": [],
    "stage": "人体研究",
    "classifications": [
      {
        "track": "保湿",
        "level1": "水分调节",
        "level2": "保湿功能"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 24786192",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24786192/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 1176",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/1176",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|人体研究",
      "保湿",
      "保湿|人体研究",
      "保湿|水分调节",
      "保湿|水分调节|人体研究",
      "保湿|水分调节|保湿功能",
      "保湿|水分调节|保湿功能|人体研究"
    ],
    "searchText": "尿素 urea urea 57-13-6 ch4n2o 角质层水合研究 低分子量保湿剂。 保湿|水分调节|保湿功能"
  },
  {
    "_id": "squalane",
    "name": "角鲨烷",
    "english": "Squalane",
    "inci": "SQUALANE",
    "aliases": [],
    "cas": "111-01-3",
    "formula": "C30H62",
    "chemical": "分子量 422.8 g/mol（PubChem）；XLogP 14.7（计算值）",
    "efficacy": "脂质配方及多酚递送研究",
    "mechanism": "",
    "delivery": "离体皮肤研究显示，含角鲨烷乳液可改变多酚在皮肤中的滞留和透过。",
    "products": [],
    "stage": "离体研究",
    "classifications": [
      {
        "track": "屏障修护",
        "level1": "皮肤脂质",
        "level2": "脂质屏障"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 35994992",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35994992/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 8089",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/8089",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|离体研究",
      "屏障修护",
      "屏障修护|皮肤脂质",
      "屏障修护|皮肤脂质|离体研究",
      "屏障修护|皮肤脂质|脂质屏障",
      "屏障修护|皮肤脂质|脂质屏障|离体研究",
      "屏障修护|离体研究"
    ],
    "searchText": "角鲨烷 squalane squalane 111-01-3 c30h62 脂质配方及多酚递送研究  屏障修护|皮肤脂质|脂质屏障"
  },
  {
    "_id": "ceramide-np",
    "name": "神经酰胺NP",
    "english": "Ceramide NP",
    "inci": "CERAMIDE NP",
    "aliases": [],
    "cas": null,
    "formula": null,
    "chemical": "",
    "efficacy": "脂质屏障修护研究",
    "mechanism": "神经酰胺类参与角质细胞间脂质层状结构。",
    "delivery": "需关注神经酰胺的溶解、脂质组成及加工工艺；该综述涉及神经酰胺类。",
    "products": [],
    "stage": "研究综述",
    "classifications": [
      {
        "track": "屏障修护",
        "level1": "皮肤脂质",
        "level2": "脂质屏障"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 39113291",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39113291/",
        "kind": "文献"
      },
      {
        "title": "PubChem · 化学身份检索",
        "url": "https://pubchem.ncbi.nlm.nih.gov/#query=Ceramide%20NP",
        "kind": "检索入口"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|研究综述",
      "屏障修护",
      "屏障修护|皮肤脂质",
      "屏障修护|皮肤脂质|研究综述",
      "屏障修护|皮肤脂质|脂质屏障",
      "屏障修护|皮肤脂质|脂质屏障|研究综述",
      "屏障修护|研究综述"
    ],
    "searchText": "神经酰胺np ceramide np ceramide np   脂质屏障修护研究 神经酰胺类参与角质细胞间脂质层状结构。 屏障修护|皮肤脂质|脂质屏障"
  },
  {
    "_id": "cholesterol",
    "name": "胆固醇",
    "english": "Cholesterol",
    "inci": "CHOLESTEROL",
    "aliases": [],
    "cas": "57-88-5",
    "formula": "C27H46O",
    "chemical": "分子量 386.7 g/mol（PubChem）；XLogP 8.7（计算值）",
    "efficacy": "皮肤脂质屏障研究",
    "mechanism": "胆固醇与神经酰胺及游离脂肪酸共同构成角质层细胞间脂质。",
    "delivery": "",
    "products": [
      {
        "brand": "CeraVe",
        "name": "Moisturizing Cream",
        "application": "品牌页面成分表列出胆固醇",
        "url": "https://africa.cerave.com/en/sitecore/content/loreal/brandsites/cerave/americas/us/home/skincare/moisturizers/moisturizing-cream"
      }
    ],
    "stage": "商业化应用",
    "classifications": [
      {
        "track": "屏障修护",
        "level1": "皮肤脂质",
        "level2": "脂质屏障"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 39113291",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39113291/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 5997",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/5997",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|商业化应用",
      "屏障修护",
      "屏障修护|商业化应用",
      "屏障修护|皮肤脂质",
      "屏障修护|皮肤脂质|商业化应用",
      "屏障修护|皮肤脂质|脂质屏障",
      "屏障修护|皮肤脂质|脂质屏障|商业化应用"
    ],
    "searchText": "胆固醇 cholesterol cholesterol 57-88-5 c27h46o 皮肤脂质屏障研究 胆固醇与神经酰胺及游离脂肪酸共同构成角质层细胞间脂质。 屏障修护|皮肤脂质|脂质屏障"
  },
  {
    "_id": "linoleic-acid",
    "name": "亚油酸",
    "english": "Linoleic Acid",
    "inci": "LINOLEIC ACID",
    "aliases": [],
    "cas": "60-33-3",
    "formula": "C18H32O2",
    "chemical": "分子量 280.4 g/mol（PubChem）；XLogP 6.8（计算值）",
    "efficacy": "含亚油酸的脂质屏障配方研究",
    "mechanism": "",
    "delivery": "配方中的脂质比例和组合需验证。",
    "products": [],
    "stage": "研究综述",
    "classifications": [
      {
        "track": "屏障修护",
        "level1": "皮肤脂质",
        "level2": "脂质屏障"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 39113291",
        "url": "https://pubmed.ncbi.nlm.nih.gov/39113291/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 5280450",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/5280450",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|研究综述",
      "屏障修护",
      "屏障修护|皮肤脂质",
      "屏障修护|皮肤脂质|研究综述",
      "屏障修护|皮肤脂质|脂质屏障",
      "屏障修护|皮肤脂质|脂质屏障|研究综述",
      "屏障修护|研究综述"
    ],
    "searchText": "亚油酸 linoleic acid linoleic acid 60-33-3 c18h32o2 含亚油酸的脂质屏障配方研究  屏障修护|皮肤脂质|脂质屏障"
  },
  {
    "_id": "tranexamic-acid",
    "name": "氨甲环酸",
    "english": "Tranexamic Acid",
    "inci": "TRANEXAMIC ACID",
    "aliases": [],
    "cas": "1197-18-8",
    "formula": "C8H15NO2",
    "chemical": "分子量 157.21 g/mol（PubChem）；XLogP -2（计算值）",
    "efficacy": "色素沉着外用研究",
    "mechanism": "",
    "delivery": "需依据具体外用制剂的证据评估。",
    "products": [],
    "stage": "人体研究",
    "classifications": [
      {
        "track": "美白提亮",
        "level1": "黑色素调控",
        "level2": "色素沉着"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 35642229",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35642229/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 5526",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/5526",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|人体研究",
      "美白提亮",
      "美白提亮|人体研究",
      "美白提亮|黑色素调控",
      "美白提亮|黑色素调控|人体研究",
      "美白提亮|黑色素调控|色素沉着",
      "美白提亮|黑色素调控|色素沉着|人体研究"
    ],
    "searchText": "氨甲环酸 tranexamic acid tranexamic acid 1197-18-8 c8h15no2 色素沉着外用研究  美白提亮|黑色素调控|色素沉着"
  },
  {
    "_id": "alpha-arbutin",
    "name": "α-熊果苷",
    "english": "Alpha-Arbutin",
    "inci": "ALPHA-ARBUTIN",
    "aliases": [],
    "cas": "84380-01-8",
    "formula": "C12H16O7",
    "chemical": "分子量 272.25 g/mol（PubChem）；XLogP -0.7（计算值）",
    "efficacy": "熊果苷类色素沉着研究；α异构体需另行核查",
    "mechanism": "",
    "delivery": "",
    "products": [],
    "stage": "研究综述",
    "classifications": [
      {
        "track": "美白提亮",
        "level1": "黑色素调控",
        "level2": "黑色素生成"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 34114938",
        "url": "https://pubmed.ncbi.nlm.nih.gov/34114938/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 158637",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/158637",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|研究综述",
      "美白提亮",
      "美白提亮|研究综述",
      "美白提亮|黑色素调控",
      "美白提亮|黑色素调控|研究综述",
      "美白提亮|黑色素调控|黑色素生成",
      "美白提亮|黑色素调控|黑色素生成|研究综述"
    ],
    "searchText": "α-熊果苷 alpha-arbutin alpha-arbutin 84380-01-8 c12h16o7 熊果苷类色素沉着研究；α异构体需另行核查  美白提亮|黑色素调控|黑色素生成"
  },
  {
    "_id": "kojic-acid",
    "name": "曲酸",
    "english": "Kojic Acid",
    "inci": "KOJIC ACID",
    "aliases": [],
    "cas": "501-30-4",
    "formula": "C6H6O4",
    "chemical": "分子量 142.11 g/mol（PubChem）；XLogP -0.9（计算值）",
    "efficacy": "外用色素沉着相关研究",
    "mechanism": "",
    "delivery": "具体外用配方及耐受性需要评估。",
    "products": [],
    "stage": "人体研究",
    "classifications": [
      {
        "track": "美白提亮",
        "level1": "黑色素调控",
        "level2": "黑色素生成"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 35642229",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35642229/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 3840",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/3840",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|人体研究",
      "美白提亮",
      "美白提亮|人体研究",
      "美白提亮|黑色素调控",
      "美白提亮|黑色素调控|人体研究",
      "美白提亮|黑色素调控|黑色素生成",
      "美白提亮|黑色素调控|黑色素生成|人体研究"
    ],
    "searchText": "曲酸 kojic acid kojic acid 501-30-4 c6h6o4 外用色素沉着相关研究  美白提亮|黑色素调控|黑色素生成"
  },
  {
    "_id": "ferulic-acid",
    "name": "阿魏酸",
    "english": "Ferulic Acid",
    "inci": "FERULIC ACID",
    "aliases": [],
    "cas": "1135-24-6",
    "formula": "C10H10O4",
    "chemical": "分子量 194.18 g/mol（PubChem）；XLogP 1.5（计算值）",
    "efficacy": "光老化与氧化应激研究",
    "mechanism": "临床前研究关注氧化应激相关作用。",
    "delivery": "需关注与其他抗氧化成分共同配方的稳定性。",
    "products": [
      {
        "brand": "SkinCeuticals",
        "name": "C E Ferulic",
        "application": "品牌页面列出 0.5% 阿魏酸",
        "url": "https://www.skinceuticals.com/vitamin-c-antioxidant-serums"
      }
    ],
    "stage": "商业化应用",
    "classifications": [
      {
        "track": "抗衰老",
        "level1": "氧化应激",
        "level2": "抗氧化"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 43121887",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43121887/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 445858",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/445858",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|商业化应用",
      "抗衰老",
      "抗衰老|商业化应用",
      "抗衰老|氧化应激",
      "抗衰老|氧化应激|商业化应用",
      "抗衰老|氧化应激|抗氧化",
      "抗衰老|氧化应激|抗氧化|商业化应用"
    ],
    "searchText": "阿魏酸 ferulic acid ferulic acid 1135-24-6 c10h10o4 光老化与氧化应激研究 临床前研究关注氧化应激相关作用。 抗衰老|氧化应激|抗氧化"
  },
  {
    "_id": "tocopherol",
    "name": "生育酚",
    "english": "Tocopherol",
    "inci": "TOCOPHEROL",
    "aliases": [],
    "cas": null,
    "formula": null,
    "chemical": "",
    "efficacy": "含生育酚及生育三烯酚的外用组合光损伤研究",
    "mechanism": "脂溶性抗氧化成分家族；具体异构体需另行识别。",
    "delivery": "",
    "products": [
      {
        "brand": "SkinCeuticals",
        "name": "C E Ferulic",
        "application": "品牌页面列出 1% α-生育酚",
        "url": "https://www.skinceuticals.com/vitamin-c-antioxidant-serums"
      }
    ],
    "stage": "商业化应用",
    "classifications": [
      {
        "track": "抗衰老",
        "level1": "氧化应激",
        "level2": "抗氧化"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 21917024",
        "url": "https://pubmed.ncbi.nlm.nih.gov/21917024/",
        "kind": "文献"
      },
      {
        "title": "PubChem · 化学身份检索",
        "url": "https://pubchem.ncbi.nlm.nih.gov/#query=Tocopherol",
        "kind": "检索入口"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|商业化应用",
      "抗衰老",
      "抗衰老|商业化应用",
      "抗衰老|氧化应激",
      "抗衰老|氧化应激|商业化应用",
      "抗衰老|氧化应激|抗氧化",
      "抗衰老|氧化应激|抗氧化|商业化应用"
    ],
    "searchText": "生育酚 tocopherol tocopherol   含生育酚及生育三烯酚的外用组合光损伤研究 脂溶性抗氧化成分家族；具体异构体需另行识别。 抗衰老|氧化应激|抗氧化"
  },
  {
    "_id": "resveratrol",
    "name": "白藜芦醇",
    "english": "Resveratrol",
    "inci": "RESVERATROL",
    "aliases": [],
    "cas": "501-36-0",
    "formula": "C14H12O3",
    "chemical": "分子量 228.24 g/mol（PubChem）；XLogP 3.1（计算值）",
    "efficacy": "光老化研究",
    "mechanism": "研究关注炎症、氧化应激和细胞外基质相关通路。",
    "delivery": "",
    "products": [],
    "stage": "研究综述",
    "classifications": [
      {
        "track": "抗衰老",
        "level1": "氧化应激",
        "level2": "抗氧化"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 43121887",
        "url": "https://pubmed.ncbi.nlm.nih.gov/43121887/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 445154",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/445154",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|研究综述",
      "抗衰老",
      "抗衰老|氧化应激",
      "抗衰老|氧化应激|抗氧化",
      "抗衰老|氧化应激|抗氧化|研究综述",
      "抗衰老|氧化应激|研究综述",
      "抗衰老|研究综述"
    ],
    "searchText": "白藜芦醇 resveratrol resveratrol 501-36-0 c14h12o3 光老化研究 研究关注炎症、氧化应激和细胞外基质相关通路。 抗衰老|氧化应激|抗氧化"
  },
  {
    "_id": "egcg",
    "name": "表没食子儿茶素没食子酸酯",
    "english": "Epigallocatechin Gallate",
    "inci": "EPIGALLOCATECHIN GALLATE",
    "aliases": [
      "EGCG"
    ],
    "cas": "989-51-5",
    "formula": "C22H18O11",
    "chemical": "分子量 458.4 g/mol（PubChem）；XLogP 1.2（计算值）",
    "efficacy": "紫外线诱导红斑的研究",
    "mechanism": "人体局部应用研究比较绿茶多酚组分的光损伤相关表现。",
    "delivery": "",
    "products": [],
    "stage": "人体研究",
    "classifications": [
      {
        "track": "抗衰老",
        "level1": "氧化应激",
        "level2": "抗氧化"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 11209110",
        "url": "https://pubmed.ncbi.nlm.nih.gov/11209110/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 65064",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/65064",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|人体研究",
      "抗衰老",
      "抗衰老|人体研究",
      "抗衰老|氧化应激",
      "抗衰老|氧化应激|人体研究",
      "抗衰老|氧化应激|抗氧化",
      "抗衰老|氧化应激|抗氧化|人体研究"
    ],
    "searchText": "表没食子儿茶素没食子酸酯 epigallocatechin gallate epigallocatechin gallate 989-51-5 c22h18o11 紫外线诱导红斑的研究 人体局部应用研究比较绿茶多酚组分的光损伤相关表现。 egcg 抗衰老|氧化应激|抗氧化"
  },
  {
    "_id": "caffeine",
    "name": "咖啡因",
    "english": "Caffeine",
    "inci": "CAFFEINE",
    "aliases": [],
    "cas": "58-08-2",
    "formula": "C8H10N4O2",
    "chemical": "分子量 194.19 g/mol（PubChem）；XLogP -0.1（计算值）",
    "efficacy": "局部及经皮递送研究",
    "mechanism": "",
    "delivery": "研究关注理化性质、皮肤渗透和递送方式。",
    "products": [],
    "stage": "研究综述",
    "classifications": [
      {
        "track": "抗衰老",
        "level1": "氧化应激",
        "level2": "抗氧化"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 26004004",
        "url": "https://pubmed.ncbi.nlm.nih.gov/26004004/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 2519",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/2519",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|研究综述",
      "抗衰老",
      "抗衰老|氧化应激",
      "抗衰老|氧化应激|抗氧化",
      "抗衰老|氧化应激|抗氧化|研究综述",
      "抗衰老|氧化应激|研究综述",
      "抗衰老|研究综述"
    ],
    "searchText": "咖啡因 caffeine caffeine 58-08-2 c8h10n4o2 局部及经皮递送研究  抗衰老|氧化应激|抗氧化"
  },
  {
    "_id": "allantoin",
    "name": "尿囊素",
    "english": "Allantoin",
    "inci": "ALLANTOIN",
    "aliases": [],
    "cas": "97-59-6",
    "formula": "C4H6N4O3",
    "chemical": "分子量 158.12 g/mol（PubChem）；XLogP -2.2（计算值）",
    "efficacy": "动物皮肤修复模型研究",
    "mechanism": "动物研究提示炎症调控、成纤维细胞增殖和细胞外基质合成相关作用。",
    "delivery": "研究采用含尿囊素的水包油乳液。",
    "products": [],
    "stage": "动物研究",
    "classifications": [
      {
        "track": "舒缓抗炎",
        "level1": "炎症调节",
        "level2": "舒缓研究"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 20877959",
        "url": "https://pubmed.ncbi.nlm.nih.gov/20877959/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 204",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/204",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|动物研究",
      "舒缓抗炎",
      "舒缓抗炎|动物研究",
      "舒缓抗炎|炎症调节",
      "舒缓抗炎|炎症调节|动物研究",
      "舒缓抗炎|炎症调节|舒缓研究",
      "舒缓抗炎|炎症调节|舒缓研究|动物研究"
    ],
    "searchText": "尿囊素 allantoin allantoin 97-59-6 c4h6n4o3 动物皮肤修复模型研究 动物研究提示炎症调控、成纤维细胞增殖和细胞外基质合成相关作用。 舒缓抗炎|炎症调节|舒缓研究"
  },
  {
    "_id": "bisabolol",
    "name": "红没药醇",
    "english": "Bisabolol",
    "inci": "BISABOLOL",
    "aliases": [],
    "cas": null,
    "formula": "C15H26O",
    "chemical": "分子量 222.37 g/mol（PubChem）；XLogP 3.8（计算值）",
    "efficacy": "α-红没药醇的炎症相关研究",
    "mechanism": "细胞及动物实验中观察到TNF-α和IL-6相关变化。",
    "delivery": "",
    "products": [],
    "stage": "动物研究",
    "classifications": [
      {
        "track": "舒缓抗炎",
        "level1": "炎症调节",
        "level2": "舒缓研究"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 24894548",
        "url": "https://pubmed.ncbi.nlm.nih.gov/24894548/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 1549992",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/1549992",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|动物研究",
      "舒缓抗炎",
      "舒缓抗炎|动物研究",
      "舒缓抗炎|炎症调节",
      "舒缓抗炎|炎症调节|动物研究",
      "舒缓抗炎|炎症调节|舒缓研究",
      "舒缓抗炎|炎症调节|舒缓研究|动物研究"
    ],
    "searchText": "红没药醇 bisabolol bisabolol  c15h26o α-红没药醇的炎症相关研究 细胞及动物实验中观察到tnf-α和il-6相关变化。 舒缓抗炎|炎症调节|舒缓研究"
  },
  {
    "_id": "madecassoside",
    "name": "羟基积雪草苷",
    "english": "Madecassoside",
    "inci": "MADECASSOSIDE",
    "aliases": [],
    "cas": "34540-22-2",
    "formula": "C48H78O20",
    "chemical": "分子量 975.1 g/mol（PubChem）；XLogP -1.2（计算值）",
    "efficacy": "复合配方的屏障修护和炎症相关研究",
    "mechanism": "",
    "delivery": "文献研究了与另一成分共同使用的纳米乳递送系统；不能单独归因于该分子。",
    "products": [],
    "stage": "人体研究",
    "classifications": [
      {
        "track": "舒缓抗炎",
        "level1": "炎症调节",
        "level2": "舒缓研究"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 37446936",
        "url": "https://pubmed.ncbi.nlm.nih.gov/37446936/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 24825675",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/24825675",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|人体研究",
      "舒缓抗炎",
      "舒缓抗炎|人体研究",
      "舒缓抗炎|炎症调节",
      "舒缓抗炎|炎症调节|人体研究",
      "舒缓抗炎|炎症调节|舒缓研究",
      "舒缓抗炎|炎症调节|舒缓研究|人体研究"
    ],
    "searchText": "羟基积雪草苷 madecassoside madecassoside 34540-22-2 c48h78o20 复合配方的屏障修护和炎症相关研究  舒缓抗炎|炎症调节|舒缓研究"
  },
  {
    "_id": "zinc-oxide",
    "name": "氧化锌",
    "english": "Zinc Oxide",
    "inci": "ZINC OXIDE",
    "aliases": [],
    "cas": "1314-13-2",
    "formula": "ZnO",
    "chemical": "无机化合物；分子量 81.4 g/mol（PubChem）",
    "efficacy": "紫外线防护研究",
    "mechanism": "无机紫外线过滤材料。",
    "delivery": "粒径和配方会影响产品的光学特性。",
    "products": [],
    "stage": "研究综述",
    "classifications": [
      {
        "track": "防晒光防护",
        "level1": "紫外线防护",
        "level2": "紫外线过滤"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 32335182",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32335182/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 3007857",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/3007857",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|研究综述",
      "防晒光防护",
      "防晒光防护|研究综述",
      "防晒光防护|紫外线防护",
      "防晒光防护|紫外线防护|研究综述",
      "防晒光防护|紫外线防护|紫外线过滤",
      "防晒光防护|紫外线防护|紫外线过滤|研究综述"
    ],
    "searchText": "氧化锌 zinc oxide zinc oxide 1314-13-2 zno 紫外线防护研究 无机紫外线过滤材料。 防晒光防护|紫外线防护|紫外线过滤"
  },
  {
    "_id": "titanium-dioxide",
    "name": "二氧化钛",
    "english": "Titanium Dioxide",
    "inci": "TITANIUM DIOXIDE",
    "aliases": [],
    "cas": "13463-67-7",
    "formula": "TiO2",
    "chemical": "无机化合物；分子量 79.866 g/mol（PubChem）",
    "efficacy": "紫外线防护研究",
    "mechanism": "无机紫外线过滤材料。",
    "delivery": "粒径和配方会影响产品的光学特性。",
    "products": [],
    "stage": "研究综述",
    "classifications": [
      {
        "track": "防晒光防护",
        "level1": "紫外线防护",
        "level2": "紫外线过滤"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 32335182",
        "url": "https://pubmed.ncbi.nlm.nih.gov/32335182/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 26042",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/26042",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|研究综述",
      "防晒光防护",
      "防晒光防护|研究综述",
      "防晒光防护|紫外线防护",
      "防晒光防护|紫外线防护|研究综述",
      "防晒光防护|紫外线防护|紫外线过滤",
      "防晒光防护|紫外线防护|紫外线过滤|研究综述"
    ],
    "searchText": "二氧化钛 titanium dioxide titanium dioxide 13463-67-7 tio2 紫外线防护研究 无机紫外线过滤材料。 防晒光防护|紫外线防护|紫外线过滤"
  },
  {
    "_id": "adenosine",
    "name": "腺苷",
    "english": "Adenosine",
    "inci": "ADENOSINE",
    "aliases": [],
    "cas": "58-61-7",
    "formula": "C10H13N5O4",
    "chemical": "分子量 267.24 g/mol（PubChem）；XLogP -1.1（计算值）",
    "efficacy": "含腺苷的外用配方细纹人体研究",
    "mechanism": "",
    "delivery": "人体研究比较含腺苷的乳霜和可溶解薄膜。",
    "products": [],
    "stage": "人体研究",
    "classifications": [
      {
        "track": "抗衰老",
        "level1": "细胞外基质",
        "level2": "胶原蛋白"
      }
    ],
    "sources": [
      {
        "title": "PubMed · PMID 18489289",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18489289/",
        "kind": "文献"
      },
      {
        "title": "PubChem · CID 60961",
        "url": "https://pubchem.ncbi.nlm.nih.gov/compound/60961",
        "kind": "化学属性"
      }
    ],
    "reviewStatus": "文献初审",
    "updatedAt": "2026-12-19",
    "filterKeys": [
      "*",
      "*|人体研究",
      "抗衰老",
      "抗衰老|人体研究",
      "抗衰老|细胞外基质",
      "抗衰老|细胞外基质|人体研究",
      "抗衰老|细胞外基质|胶原蛋白",
      "抗衰老|细胞外基质|胶原蛋白|人体研究"
    ],
    "searchText": "腺苷 adenosine adenosine 58-61-7 c10h13n5o4 含腺苷的外用配方细纹人体研究  抗衰老|细胞外基质|胶原蛋白"
  }
]

export const categories: Category[] = [
  {
    "_id": "track-0",
    "name": "美白提亮",
    "children": [
      {
        "name": "黑色素调控",
        "children": [
          "色素沉着",
          "黑色素生成"
        ]
      },
      {
        "name": "皮肤更新",
        "children": [
          "角质更新"
        ]
      }
    ]
  },
  {
    "_id": "track-1",
    "name": "屏障修护",
    "children": [
      {
        "name": "皮肤屏障",
        "children": [
          "屏障功能"
        ]
      },
      {
        "name": "皮肤脂质",
        "children": [
          "脂质屏障"
        ]
      }
    ]
  },
  {
    "_id": "track-2",
    "name": "抗衰老",
    "children": [
      {
        "name": "光老化",
        "children": [
          "皮肤更新"
        ]
      },
      {
        "name": "细胞外基质",
        "children": [
          "胶原蛋白"
        ]
      },
      {
        "name": "氧化应激",
        "children": [
          "抗氧化"
        ]
      }
    ]
  },
  {
    "_id": "track-3",
    "name": "控油祛痘",
    "children": [
      {
        "name": "皮脂与痘痘",
        "children": [
          "痘痘相关研究"
        ]
      }
    ]
  },
  {
    "_id": "track-4",
    "name": "保湿",
    "children": [
      {
        "name": "水分调节",
        "children": [
          "保湿功能"
        ]
      }
    ]
  },
  {
    "_id": "track-5",
    "name": "舒缓抗炎",
    "children": [
      {
        "name": "炎症调节",
        "children": [
          "舒缓研究"
        ]
      }
    ]
  },
  {
    "_id": "track-6",
    "name": "防晒光防护",
    "children": [
      {
        "name": "紫外线防护",
        "children": [
          "紫外线过滤"
        ]
      }
    ]
  }
]
