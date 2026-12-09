---
title: "太阳正在下沉"
condition: sun.is_descending
domain: sun
description: "测试太阳是否正在下沉。"
related_conditions:
  - sun.is_ascending
  - sun.is_set
  - sun.is_evening_twilight
---

**太阳正在下沉**条件在太阳下沉期间通过。这发生在太阳正午到太阳午夜之间的半天，此时太阳的高度角正在降低。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)来计算这一点。

使用它可以在不指定具体时间的情况下区分下午、傍晚与上午。例如，只在太阳下沉时运行某个例程，而与季节无关。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**And if**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**太阳正在下沉**。
5. 选择**保存**。

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `sun.is_descending`。它没有选项：

{% example %}
condition: |
  condition: sun.is_descending
{% endexample %}

在太阳向太阳午夜下沉期间，此条件通过。

## 了解更多

- 此条件不使用目标。它检查您配置的家庭位置的太阳状态。
- 下沉涵盖一天中整个下沉的半段，从太阳正午到太阳午夜，包括日落后的时间。它不限于白天。如果您只想要下沉的白天时段，请与[太阳已升起](/home-assistant/conditions/sun.is_up/)结合使用。
- 对于一天中相反的半段，请使用[太阳正在升起](/home-assistant/conditions/sun.is_ascending/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在下午放下遮阳篷

当露台变热时放下遮阳篷，但仅在太阳下沉时执行，这样它响应的是下午的阳光而不是温暖的上午。

- **触发器**：数值状态越过阈值
  - **实体**：露台温度
  - **高于**：`28`
- **条件**：太阳正在下沉
- **动作**：关闭遮罩
  - **目标**：露台遮阳篷

{% details "YAML example for afternoon-only awning" %}

{% example %}
automation: |
  alias: "Lower awning on a hot afternoon"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.patio_temperature
      above: 28
  conditions:
    - condition: sun.is_descending
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.patio_awning
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
