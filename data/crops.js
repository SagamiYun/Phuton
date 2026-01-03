export const crops = [
    {
        id: "tomato",
        name: "番茄",
        image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80",
        tags: ["新手友好", "阳台", "喜光"],
        description: "番茄是家庭种植中最受欢迎的蔬菜之一，果实鲜美多汁。",
        requirements: {
            sunlight: 5,
            water_frequency: 3,
            soil_drainage: 4,
            space: 3,
            temp_min: 10,
            difficulty: 2
        },
        weight_profile: {
            sunlight_weight: 0.4,
            water_weight: 0.2
        },
        // USDA 耐寒分区：番茄喜温，Zone 5-11
        hardiness: {
            minZone: 5,
            maxZone: 11
        },
        // 光周期：中性植物，开花不受日照长度影响
        photoperiod: "day-neutral",
        // 化感作用：朋友圈
        companionship: {
            good: ["basil", "carrot"],
            bad: ["chili", "potato"] // 茄科相克
        },
        // VPD 范围 (kPa)
        vpd_range: { min: 0.8, max: 1.2 }
    },
    {
        id: "mint",
        name: "薄荷",
        image: "https://images.unsplash.com/photo-1628556270448-4d4e6a4d3d63?auto=format&fit=crop&w=800&q=80",
        tags: ["极易成活", "香草", "耐阴"],
        description: "薄荷生命力极强，适合新手，可用于泡茶或烹饪。",
        requirements: {
            sunlight: 2,
            water_frequency: 5,
            soil_drainage: 3,
            space: 1,
            temp_min: 5,
            difficulty: 1
        },
        weight_profile: {
            sunlight_weight: 0.1,
            water_weight: 0.5
        },
        // USDA 耐寒分区：薄荷极耐寒，Zone 3-11
        hardiness: {
            minZone: 3,
            maxZone: 11
        },
        // 光周期：长日照植物（夏季开花）
        photoperiod: "long-day",
        // 化感作用
        companionship: {
            good: ["tomato", "cabbage"],
            bad: ["strawberry"] // 根系侵略性强
        },
        // VPD 范围
        vpd_range: { min: 0.5, max: 1.0 }
    },
    {
        id: "strawberry",
        name: "草莓",
        image: "https://images.unsplash.com/photo-1464965911861-746a04b4b0a6?auto=format&fit=crop&w=800&q=80",
        tags: ["高颜值", "需精心照料", "喜光"],
        description: "草莓香甜可口，但需要精心的照料和充足的阳光。",
        requirements: {
            sunlight: 4,
            water_frequency: 3,
            soil_drainage: 5,
            space: 2,
            temp_min: 0,
            difficulty: 4
        },
        weight_profile: {
            sunlight_weight: 0.3,
            water_weight: 0.3
        },
        // USDA 耐寒分区：草莓耐寒，Zone 3-10
        hardiness: {
            minZone: 3,
            maxZone: 10
        },
        // 光周期：短日照植物（秋季花芽分化）
        photoperiod: "short-day",
        // 化感作用
        companionship: {
            good: ["lettuce", "spinach"],
            bad: ["cabbage", "mint"]
        },
        // VPD 范围
        vpd_range: { min: 0.8, max: 1.1 }
    },
    {
        id: "chili",
        name: "辣椒",
        image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
        tags: ["调味必备", "耐热", "多产"],
        description: "辣椒品种繁多，种植简单，是厨房必备的调味品。",
        requirements: {
            sunlight: 5,
            water_frequency: 2,
            soil_drainage: 4,
            space: 2,
            temp_min: 15,
            difficulty: 2
        },
        weight_profile: {
            sunlight_weight: 0.4,
            water_weight: 0.1
        },
        // USDA 耐寒分区：辣椒怕冷，Zone 9-12（寒冷地区需作一年生栽培）
        hardiness: {
            minZone: 9,
            maxZone: 12
        },
        // 光周期：中性植物
        photoperiod: "day-neutral",
        // 化感作用
        companionship: {
            good: ["basil", "onion"],
            bad: ["tomato", "bean"]
        },
        // VPD 范围
        vpd_range: { min: 0.8, max: 1.5 }
    },
    {
        id: "lettuce",
        name: "生菜",
        image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=800&q=80",
        tags: ["速生", "耐阴", "沙拉"],
        description: "生菜生长速度快，适合水培或土培，是沙拉的主角。",
        requirements: {
            sunlight: 3,
            water_frequency: 4,
            soil_drainage: 3,
            space: 2,
            temp_min: 5,
            difficulty: 1
        },
        weight_profile: {
            sunlight_weight: 0.2,
            water_weight: 0.4
        },
        // USDA 耐寒分区：生菜耐寒，Zone 4-9
        hardiness: {
            minZone: 4,
            maxZone: 9
        },
        // 光周期：长日照植物（夏季易抽苔变苦）
        photoperiod: "long-day",
        // 化感作用
        companionship: {
            good: ["strawberry", "carrot"],
            bad: ["parsley"]
        },
        // VPD 范围
        vpd_range: { min: 0.6, max: 1.0 }
    }
];
