---
title: "月亮渐盈"
condition: moon.is_waxing
domain: moon
description: "测试月亮是否处于渐盈阶段。"
related_conditions:
  - moon.is_waning
  - moon.is_phase
---

**月亮渐盈**（Moon is waxing）条件在月亮处于渐盈阶段时通过，即农历月的上半段，此时被照亮的部分从新月逐渐增长至满月。Home Assistant 根据日期进行计算，因此无需账户、无需互联网连接，也无需位置信息。

可以用它来让自动化仅在月亮周期的渐盈阶段运行，例如只在月亮逐渐变圆的过程中执行某个例程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且满足** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **月亮渐盈**。
5. 选择 **保存**。

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `moon.is_waxing`。它没有任何选项：

{% example %}
condition: |
  condition: moon.is_waxing
{% endexample %}

只要月亮处于渐盈阶段，此条件就会通过。

## 了解更多

- 此条件不使用目标。它检查的是月相，而月相在地球上任何地方都相同，因此不依赖于你的[家庭位置](/home-assistant/docs/configuration/basic/)。
- 月亮从新月渐盈至满月，然后从满月渐亏回到新月。如需相反的判断，请使用[月亮渐亏](/home-assistant/conditions/moon.is_waning/)。
- 月相基于日期计算，因此每天最多变化一次。
- 如果要测试某个具体的月相而不是盈亏方向，请使用[月相](/home-assistant/conditions/moon.is_phase/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：月亮渐盈时的种植提醒

一些园丁根据月相播种。每天早上发送一条提醒，但仅在月亮渐盈时发送。

- **触发器**：时间
  - **在时间**：上午 9:00:00
- **条件**：月亮渐盈
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a waxing moon reminder" %}

{% example %}
automation: |
  alias: "Waxing moon planting reminder"
  triggers:
    - trigger: time
      at: "09:00:00"
  conditions:
    - condition: moon.is_waxing
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The moon is waxing, a good time to sow."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
