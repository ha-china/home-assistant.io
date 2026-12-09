---
title: "月亮正在亏缺"
condition: moon.is_waning
domain: moon
description: "测试月亮是否正在亏缺。"
related_conditions:
  - moon.is_waxing
  - moon.is_phase
---

**月亮正在亏缺**（Moon is waning）条件在月亮处于亏缺阶段时通过。亏缺是农历月的后半段，此时被照亮的部分从满月逐渐缩小回到新月。Home Assistant 根据日期进行计算，因此不需要账户、不需要互联网连接，也不需要位置信息。

可以使用它将自动化限制在月相周期的亏缺半段，例如只在月亮逐渐走向黑暗时运行某个例程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **月亮正在亏缺**。
5. 选择 **保存**。

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `moon.is_waning`。它没有任何选项：

{% example %}
condition: |
  condition: moon.is_waning
{% endexample %}

在月亮处于亏缺阶段时，此条件通过。

## 了解更多

- 此条件不使用目标。它检查的是月相，而月相在地球上任何地方都相同，因此不依赖于你的[家庭位置](/home-assistant/docs/configuration/basic/)。
- 月亮从满月亏缺到新月，然后从新月盈涨到满月。如需相反的检查，请使用[月亮正在盈涨](/home-assistant/conditions/moon.is_waxing/)。
- 月相基于日期计算，因此每天最多变化一次。
- 如果要测试单个具体月相而不是盈亏方向，请使用[月相](/home-assistant/conditions/moon.is_phase/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：月亮亏缺时的放松提醒

每天晚上发送一条温和的放松提醒，但仅在月亮正在亏缺时发送。

- **触发器**：时间
  - **时间**：晚上 9:00:00
- **条件**：月亮正在亏缺
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "月亮亏缺提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Waning moon wind-down reminder"
  triggers:
    - trigger: time
      at: "21:00:00"
  conditions:
    - condition: moon.is_waning
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The moon is waning."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
