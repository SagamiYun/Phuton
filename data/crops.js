export const crops = [
    {
        id: "tomato",
        name: "番茄",
        image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80",
        tags: ["新手友好", "阳台", "喜光"],
        description: "番茄是家庭种植中最受欢迎的蔬菜之一，果实鲜美多汁。",
        requirements: {
            sunlight: 5,        // 5=全日照
            water_frequency: 3, // 3=中等
            soil_drainage: 4,   // 4=要求高
            space: 3,           // 3=中等 (需要支架)
            temp_min: 10,
            difficulty: 2       // 2=较易
        },
        weight_profile: {
            sunlight_weight: 0.4,
            water_weight: 0.2
        }
    },
    {
        id: "mint",
        name: "薄荷",
        image: "https://images.unsplash.com/photo-1628556270448-4d4e6a4d3d63?auto=format&fit=crop&w=800&q=80",
        tags: ["极易成活", "香草", "耐阴"],
        description: "薄荷生命力极强，适合新手，可用于泡茶或烹饪。",
        requirements: {
            sunlight: 2,        // 2=半阴
            water_frequency: 5, // 5=需水多
            soil_drainage: 3,   // 3=一般
            space: 1,           // 1=极小
            temp_min: 5,
            difficulty: 1       // 1=极易
        },
        weight_profile: {
            sunlight_weight: 0.1, // 对光照不敏感
            water_weight: 0.5     // 缺水易死
        }
    },
    {
        id: "strawberry",
        name: "草莓",
        image: "https://images.unsplash.com/photo-1464965911861-746a04b4b0a6?auto=format&fit=crop&w=800&q=80",
        tags: ["高颜值", "需精心照料", "喜光"],
        description: "草莓香甜可口，但需要精心的照料和充足的阳光。",
        requirements: {
            sunlight: 4,        // 4=充足光照
            water_frequency: 3, // 3=中等
            soil_drainage: 5,   // 5=极高 (怕涝)
            space: 2,           // 2=小
            temp_min: 0,
            difficulty: 4       // 4=较难
        },
        weight_profile: {
            sunlight_weight: 0.3,
            water_weight: 0.3
        }
    },
    {
        id: "chili",
        name: "辣椒",
        image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
        tags: ["调味必备", "耐热", "多产"],
        description: "辣椒品种繁多，种植简单，是厨房必备的调味品。",
        requirements: {
            sunlight: 5,        // 5=全日照
            water_frequency: 2, // 2=耐旱
            soil_drainage: 4,   // 4=高
            space: 2,           // 2=小
            temp_min: 15,
            difficulty: 2       // 2=较易
        },
        weight_profile: {
            sunlight_weight: 0.4,
            water_weight: 0.1
        }
    },
    {
        id: "lettuce",
        name: "生菜",
        image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=800&q=80",
        tags: ["速生", "耐阴", "沙拉"],
        description: "生菜生长速度快，适合水培或土培，是沙拉的主角。",
        requirements: {
            sunlight: 3,        // 3=散射光
            water_frequency: 4, // 4=喜湿
            soil_drainage: 3,   // 3=一般
            space: 2,           // 2=小
            temp_min: 5,
            difficulty: 1       // 1=极易
        },
        weight_profile: {
            sunlight_weight: 0.2,
            water_weight: 0.4
        }
    }
];
