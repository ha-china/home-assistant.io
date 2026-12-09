---
title: "太阳正在上升"
condition: sun.is_ascending
domain: sun
description: "测试太阳是否正在上升。"
related_conditions:
  - sun.is_descending
  - sun.is_up
  - sun.is_morning_twilight
---

**太阳正在上升**条件在太阳处于上升阶段时通过。这发生在从太阳午夜到太阳正午之间的半天内，此时太阳的高度角正在增加。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)来计算这一点。

使用它可以在不指定具体时钟时间的情况下区分上午和下午。例如，只在太阳正在上升时运行某个例行任务，而不受季节影响。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **Sun is ascending**。
5. 选择 **Save**。

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `sun.is_ascending`。它没有任何选项：

{% example %}
condition: |
  condition: sun.is_ascending
{% endexample %}

在太阳向太阳正午上升的过程中，此条件通过。

## 了解更多

- 此条件不使用目标。它检查的是您配置的家庭位置处的太阳状态。
- "正在上升"涵盖一天中整个上升的半段，从太阳午夜一直到太阳正午，包括日出前的时间。它不仅限于白天。如果您只想要上升阶段的白天时间，请将其与 [Sun is up](/home-assistant/conditions/sun.is_up/) 结合使用。
- 对于一天中的另一半时间，请使用 [Sun is descending](/home-assistant/conditions/sun.is_descending/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在太阳上升时打开早晨窗帘

当客厅亮度超过某个阈值时，升起窗帘，但仅在太阳仍在上升时才执行，这样同样明亮的傍晚就不会触发它。

- **触发器**：数值状态越过阈值
  - **实体**：客厅照度
  - **高于**：`5000`
- **条件**：太阳正在上升
- **动作**：打开遮罩（cover）

{% details "YAML example for morning-only blinds" %}

{% example %}
automation: |
  alias: "Raise blinds on a bright morning"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.living_room_illuminance
      above: 5000
  conditions:
    - condition: sun.is_ascending
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.living_room_blinds
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
