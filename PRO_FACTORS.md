# Phuton Pro Factors 技术实现总结

本文档记录了 Phuton 项目中引入的四个高级种植因子（Pro Factors）的技术实现细节及数学模型。

## 1. USDA 耐寒分区 (Hardiness Zones)

### 功能描述
基于 USDA（美国农业部）制定的植物耐寒分区系统，判断植物是否适合在用户所在地区过冬。

### 数据结构
在 `crops.js` 中为每个作物添加 `hardiness` 字段：
```javascript
hardiness: {
    minZone: 3, // 最低耐受分区
    maxZone: 11 // 最高耐受分区
}
```

### 核心逻辑
采用“一票否决”制。如果用户的分区低于植物的 `minZone`，则该植物不适合户外种植。
```javascript
if (userZone < crop.hardiness.minZone) {
    isCompatible = false;
}
```

## 2. 光周期 (Photoperiodism)

### 功能描述
根据植物对日照长度的反应（光周期），结合当前季节，预测植物的开花、结果或抽苔风险。

### 数据结构
```javascript
photoperiod: "short-day" | "long-day" | "day-neutral"
```

### 判定逻辑 (北半球)
*   **长日照季节**: 4月 - 9月
*   **短日照季节**: 10月 - 3月

| 植物类型 | 长日照季节 (4-9月) | 短日照季节 (10-3月) |
| :--- | :--- | :--- |
| **短日照植物** | ⚠️ 只长叶不开花 | ✅ 正常开花结果 |
| **长日照植物** | ✅ 正常开花 / ⚠️ 易抽苔(如生菜) | ⚠️ 生长缓慢 |
| **中性植物** | ✅ 正常 | ✅ 正常 |

## 3. 化感作用 (Allelopathy)

### 功能描述
基于植物间的生化相互作用，判断相邻种植的植物是“伴生”还是“相克”。

### 数据结构
```javascript
companionship: {
    good: ["tomato", "basil"], // 互利共生
    bad: ["potato", "fennel"]  // 相互抑制/易感病
}
```

### 冲突检测算法
双向检测机制：
1.  检查 Plant A 的 `bad` 列表中是否包含 Plant B。
2.  检查 Plant B 的 `bad` 列表中是否包含 Plant A。
任一条件满足即触发警告。

## 4. VPD (饱和水汽压差)

### 功能描述
VPD (Vapor Pressure Deficit) 是衡量大气干旱程度对植物蒸腾作用影响的指标。比单纯的相对湿度 (RH) 更具指导意义。

### 数学模型
VPD 的计算涉及以下公式：

1.  **SVP (饱和水汽压)**:
    $$ SVP = 0.61078 \times e^{\frac{17.27 \times T}{T + 237.3}} $$
    *   $T$: 空气温度 (°C)
    *   $SVP$ 单位: kPa

2.  **VP (实际水汽压)**:
    $$ VP = SVP \times \frac{RH}{100} $$
    *   $RH$: 相对湿度 (%)

3.  **VPD (饱和水汽压差)**:
    $$ VPD = SVP - VP $$

### 评价标准
| VPD 范围 (kPa) | 状态 | 描述 |
| :--- | :--- | :--- |
| **< 0.4** | 危险 (过低) | 蒸腾受阻，易患霉菌病害 |
| **0.4 - 0.8** | 低 | 适合幼苗、扦插期 |
| **0.8 - 1.2** | **最佳** | 气孔开放度最大，光合作用效率最高 |
| **1.2 - 1.6** | 高 | 适合生殖生长（开花结果），需水量大 |
| **> 1.6** | 危险 (过高) | 气孔关闭以防脱水，生长停滞 |

## 组件清单
*   `components/Matcher.jsx`: 集成 USDA 分区选择。
*   `components/CropCard.jsx`: 集成光周期和耐寒区展示。
*   `components/GardenBuilder.jsx`: 化感作用演示组件。
*   `components/VPDGauge.jsx`: VPD 计算与可视化组件。
