import type { VisualSkill } from "@/lib/visual-skills/types";

const commonNegativePrompt =
  "low quality, blurry, distorted body, distorted hands, extra limbs, broken clothing details, text artifacts, watermark, logo distortion";

export const visualSkills: VisualSkill[] = [
  {
    id: "quick-try-on",
    name: "服装快速上身",
    shortName: "快速上身",
    description: "上传服装图和模特图后，自动生成模特上身搭配图，可加入配饰、场景、姿势和文字说明。",
    category: "fashion",
    requiredInputs: [
      {
        id: "garment",
        label: "服装图",
        type: "garment",
        required: true,
        maxCount: 1,
        helperText: "清晰展示衣服版型、纹理和颜色。",
      },
      {
        id: "model",
        label: "模特图",
        type: "model",
        required: true,
        maxCount: 1,
        helperText: "正面或半身模特图效果最佳。",
      },
    ],
    optionalInputs: [
      {
        id: "accessory",
        label: "搭配",
        type: "accessory",
        required: false,
        maxCount: 4,
        helperText: "包、鞋、配饰等搭配参考。",
      },
      {
        id: "background",
        label: "场景",
        type: "background",
        required: false,
        maxCount: 1,
        helperText: "指定棚拍、街拍、居家等场景。",
      },
      {
        id: "pose",
        label: "姿势",
        type: "pose",
        required: false,
        maxCount: 1,
        helperText: "用于控制模特姿势和构图。",
      },
    ],
    outputType: "image",
    defaultModel: "nano-banana-image",
    defaultParams: {
      aspectRatio: "3:4",
      resolution: "1K",
      count: 1,
      quality: "standard",
    },
    promptTemplate:
      "Create a professional fashion try-on image. Preserve the garment design, color, texture, and silhouette from {garment}. Put it naturally on the model from {model}. Keep realistic fabric drape, commercial lighting, clean composition, and ecommerce-ready styling. {userPrompt}",
    negativePrompt: commonNegativePrompt,
    examples: [
      {
        title: "连衣裙快速上身",
        description: "服装平铺图 + 女模特图 -> 生成棚拍上身图。",
      },
      {
        title: "外套搭配",
        description: "夹克图 + 模特图 + 包包参考 -> 生成完整穿搭图。",
      },
    ],
    status: "mock",
  },
  {
    id: "ai-outfit-change",
    name: "AI 换衣",
    shortName: "AI换衣",
    description: "将服装图换到模特身上，支持固定脸部、背景和参考姿势，是第一阶段主功能。",
    category: "fashion",
    requiredInputs: [
      {
        id: "garment",
        label: "服装图",
        type: "garment",
        required: true,
        maxCount: 1,
        helperText: "必须能看清服装细节。",
      },
      {
        id: "model",
        label: "模特图",
        type: "model",
        required: true,
        maxCount: 1,
        helperText: "目标人物或模特照片。",
      },
    ],
    optionalInputs: [
      {
        id: "face",
        label: "固定面部",
        type: "face",
        required: false,
        maxCount: 1,
        helperText: "保持人物面部一致性。",
      },
      {
        id: "background",
        label: "固定背景",
        type: "background",
        required: false,
        maxCount: 1,
        helperText: "保持或指定背景环境。",
      },
      {
        id: "pose",
        label: "参考姿势",
        type: "pose",
        required: false,
        maxCount: 1,
        helperText: "约束姿态、站姿和动作。",
      },
    ],
    outputType: "image",
    defaultModel: "nano-banana-image",
    defaultParams: {
      aspectRatio: "3:4",
      resolution: "1K",
      count: 1,
      quality: "standard",
    },
    promptTemplate:
      "Perform a realistic AI outfit change. Use {garment} as the exact clothing reference and {model} as the target model. Preserve body proportions, identity cues, garment pattern, seams, material, and natural lighting. If face/background/pose references exist, respect them as strong references. Output a clean fashion product image. {userPrompt}",
    negativePrompt: commonNegativePrompt,
    examples: [
      {
        title: "服装图 + 模特图换衣",
        description: "最基础的换装链路，适合商品图快速出样。",
      },
      {
        title: "固定脸部换衣",
        description: "加入面部图，提升同一模特的一致性。",
      },
    ],
    status: "mock",
  },
  {
    id: "pose-variation",
    name: "姿势裂变",
    shortName: "姿势裂变",
    description: "用一张模特图和姿势参考生成多种动作变化，适合批量扩展商品展示图。",
    category: "fashion",
    requiredInputs: [
      {
        id: "model",
        label: "模特图",
        type: "model",
        required: true,
        maxCount: 1,
        helperText: "需要裂变姿势的原始模特图。",
      },
      {
        id: "pose",
        label: "姿势图",
        type: "pose",
        required: true,
        maxCount: 1,
        helperText: "参考动作、站姿或构图。",
      },
    ],
    optionalInputs: [
      {
        id: "style",
        label: "风格参考",
        type: "style",
        required: false,
        maxCount: 1,
        helperText: "控制摄影风格、色调或品牌感。",
      },
    ],
    outputType: "image",
    defaultModel: "nano-banana-image",
    defaultParams: {
      aspectRatio: "3:4",
      resolution: "1K",
      count: 2,
      quality: "standard",
    },
    promptTemplate:
      "Generate pose variations for the model in {model} using {pose} as the pose reference. Preserve outfit, identity, body shape, and visual consistency while changing posture naturally. Create commercial fashion images with clean lighting. {userPrompt}",
    negativePrompt: commonNegativePrompt,
    examples: [
      {
        title: "站姿变坐姿",
        description: "保持服装和人物一致，切换为坐姿展示。",
      },
      {
        title: "多姿势商品图",
        description: "同一模特生成多张统一风格商品图。",
      },
    ],
    status: "mock",
  },
  {
    id: "detail-page",
    name: "详情页制作",
    shortName: "详情页",
    description: "上传最多 4 张产品图，结合风格参考与卖点文案，生成电商详情页视觉草稿。",
    category: "commerce",
    requiredInputs: [
      {
        id: "product",
        label: "产品图",
        type: "product",
        required: true,
        maxCount: 4,
        helperText: "最多 4 张，覆盖主图、细节、场景。",
      },
    ],
    optionalInputs: [
      {
        id: "style",
        label: "风格参考",
        type: "style",
        required: false,
        maxCount: 2,
        helperText: "参考详情页风格、配色或排版。",
      },
      {
        id: "text",
        label: "文案",
        type: "text",
        required: false,
        maxCount: 1,
        helperText: "商品卖点、材质、活动信息。",
      },
    ],
    outputType: "detail-page",
    defaultModel: "nano-banana-image",
    defaultParams: {
      aspectRatio: "4:5",
      resolution: "1K",
      count: 1,
      quality: "standard",
    },
    promptTemplate:
      "Create an ecommerce product detail page visual using {product}. Build a premium composition with product selling points, clean spacing, modular blocks, and consistent brand styling. Use style references if provided. {userPrompt}",
    negativePrompt: "low quality, unreadable text, cluttered layout, distorted product, watermark",
    examples: [
      {
        title: "四图详情页",
        description: "主图 + 材质 + 场景 + 细节 -> 详情页草稿。",
      },
      {
        title: "家纺详情页",
        description: "根据床品图生成统一风格详情页。",
      },
    ],
    status: "mock",
  },
  {
    id: "ai-video",
    name: "AI 视频",
    shortName: "AI视频",
    description: "基于首帧图、商品图或模特图生成短视频，MVP 阶段先预留入口。",
    category: "video",
    requiredInputs: [
      {
        id: "product",
        label: "首帧/参考图",
        type: "product",
        required: true,
        maxCount: 1,
        helperText: "作为视频首帧或主体参考。",
      },
    ],
    optionalInputs: [
      {
        id: "text",
        label: "运镜说明",
        type: "text",
        required: false,
        maxCount: 1,
        helperText: "描述镜头、时长和动作。",
      },
    ],
    outputType: "video",
    defaultModel: "nano-banana-video",
    defaultParams: {
      aspectRatio: "9:16",
      resolution: "720P",
      count: 1,
      quality: "draft",
    },
    promptTemplate:
      "Create a short ecommerce-ready AI video from {product}. Use subtle camera movement, stable subject identity, and premium commercial lighting. {userPrompt}",
    negativePrompt: "flicker, distorted face, unstable product, watermark, text artifacts",
    examples: [
      {
        title: "商品短视频",
        description: "首帧图生成 5 秒商品展示视频。",
      },
    ],
    status: "planned",
  },
];

export function getVisualSkills() {
  return visualSkills;
}

export function getVisualSkillById(id: string) {
  return visualSkills.find((skill) => skill.id === id) ?? null;
}
