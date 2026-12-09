---
description: 将月亮传感器集成到 Home Assistant 的说明。
ha_release: 0.38
ha_domain: moon
---

**Moon**（月亮）{% term integration %} 为 Home Assistant 添加一个传感器，告诉你当前月相，从新月到满月再循环往复。

它根据当前日期在你自己的系统上计算月相，因此不需要账户、API 密钥，也不需要互联网连接。你可以在仪表盘上显示月相，或将其用作自动化中的条件，例如只在满月当晚运行花园灯光场景。

{% include integrations/config_flow.md %}

无需任何设置。Moon 集成没有选项，并且只能添加一次。

## 支持的功能

### 传感器

该集成提供一个 **Phase**（月相）传感器。它将当前月相报告为以下八个值之一：

- **New moon（新月）**：月亮位于地球和太阳之间，不可见。
- **Waxing crescent（娥眉月）**：一弯细长的光弧，每晚逐渐增大。
- **First quarter（上弦月）**：半个月亮被照亮，且被照亮的部分在增大。
- **Waxing gibbous（盈凸月）**：超过一半被照亮，并继续向满月增大。
- **Full moon（满月）**：月亮的整个正面都被照亮。
- **Waning gibbous（亏凸月）**：超过一半被照亮，但被照亮的部分在缩小。
- **Last quarter（下弦月）**：半个月亮被照亮，且被照亮的部分在缩小。
- **Waning crescent（残月）**：一弯细长的光弧，逐渐缩小直至下一个新月。

传感器为每个月相显示对应的月亮图标，因此你可以一眼识别当前月相。

<p class='img'>
<img src='/home-assistant/images/screenshots/more-info-dialog-moon.png' alt="显示当前月相的更多信息对话框。">
{% term "more info dialog" %} 显示当前月相。
</p>

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

## 数据更新

月相是根据当前日期在你自己的系统上计算的，因此不会从互联网获取任何数据。Home Assistant 会随着日期推进重新计算，因此该传感器每天最多变化一次。

## 已知限制

- 月相仅基于日期。该传感器不会报告确切的照亮百分比、月出和月落时间，也不会报告月亮从你所在位置或半球看起来的样子。
- 触发器（trigger）和条件（condition）也仅基于月相。它们不会对月出、月落、月亮高度角或确切的照亮百分比作出反应。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
