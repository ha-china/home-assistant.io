---
title: "针对每一项重复"
building_block: repeat_for_each
category: repeating
description: "对列表中的每一项运行一组动作。"
related_building_blocks:
  - repeat_count
  - repeat_while
  - repeat_until
---

**针对每一项重复**（Repeat for each）构建模块会对列表中的每一项运行一组动作。当你想对多个项目执行相同的操作时可以使用它，例如，逐个关闭一组灯。

## 在用户界面中使用此构建模块

1. 进入 {% my automations title="**设置** > **自动化与场景**" %} 并选择一个自动化。要编辑脚本，请进入**脚本**标签页并选择该脚本。
2. 在自动化的**然后执行**部分，或脚本的**序列**部分，选择**添加动作**。
3. 选择**模块**，然后选择**针对每一项重复**。
4. 在**针对列表中的每一项**中，以 YAML 格式输入项目列表，例如：

   ```yaml
   - "living_room"
   - "kitchen"
   ```

5. 在**动作**下，选择**添加动作**，并添加要对每一项运行的动作。要在模板中使用当前项目，请使用 `repeat.item`。
6. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
For each item in list:
  description: 项目列表。动作会对每一项运行一次。
  required: true
Actions:
  description: 要对每一项运行的动作。
  required: true
{% endoptions_ui %}

## 在 YAML 中使用此构建模块

在 YAML 中，将 `repeat` 与 `for_each` 和 `sequence` 一起使用。此示例关闭三盏灯：

{% example %}
action: |
  repeat:
    for_each:
      - "living_room"
      - "kitchen"
      - "office"
    sequence:
      - action: light.turn_off
        target:
          entity_id: "light.{{ repeat.item }}"
{% endexample %}

项目也可以是模板，或者是键值对的映射：

{% example %}
action: |
  repeat:
    for_each:
      - language: English
        message: Hello World
      - language: Dutch
        message: Hallo Wereld
    sequence:
      - action: notify.phone
        data:
          title: "Message in {{ repeat.item.language }}"
          message: "{{ repeat.item.message }}!"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
repeat:
  description: 重复设置。
  required: true
  type: map
  keys:
    for_each:
      description: 项目列表，或返回列表的模板。
      required: true
      type: [list, template]
    sequence:
      description: 要对每一项运行的动作。
      required: true
      type: list
{% endoptions_yaml %}

### 重复变量

在动作重复执行期间，`repeat` 变量会显示当前使用的是哪个项目：

- `repeat.item`：列表中的当前项目。
- `repeat.index`：轮次的编号：`1`、`2`、`3`，依此类推。
- `repeat.first`：在第一轮期间为 `true`。
- `repeat.last`：在最后一轮期间为 `true`。

## 了解更多

- 列表可以是固定列表，也可以是由模板创建的列表。如果模板没有返回列表，自动化或脚本将报错停止。

## 示例

### 自动化：为每个电量低的传感器发送通知

每天晚上，此自动化会遍历所有带有“电量检查”（Battery check）{% term label %}的实体，并为每个电量低于 20% 的实体发送单独的通知。通知中包含传感器的名称。请自行创建标签，并将其添加到你的电池传感器上，位置在 {% my labels title="**设置** > **区域、标签与地理位置区域** > **标签**" %}。

列表来自模板，因此当你将标签添加到更多传感器时，列表会随之变化。在重复模块内部，`repeat.item` 是当前传感器的实体 ID。

- **触发器**：时间
  - **时间**：`20:00`
- **动作**：针对每一项重复
  - **针对列表中的每一项**：`{{ label_entities('Battery check') }}`
  - **动作**：
    - **动作**：如果-则
      - **如果**：
        - **条件**：模板
          - **值模板**：`{{ states(repeat.item) | float(100) < 20 }}`
      - **则**：
        - **动作**：发送通知消息
          - **目标**：My Device（`notify.my_device`）
          - **消息**：`{{ state_attr(repeat.item, 'friendly_name') }} has {{ states(repeat.item) }}% battery left.`

{% details "YAML example" %}

{% example %}
automation: |
  alias: "Notify about low batteries"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - repeat:
        for_each: "{{ label_entities('Battery check') }}"
        sequence:
          - if:
              - "{{ states(repeat.item) | float(100) < 20 }}"
            then:
              - action: notify.send_message
                target:
                  entity_id: notify.my_device
                data:
                  message: >
                    {{ state_attr(repeat.item, 'friendly_name') }} has
                    {{ states(repeat.item) }}% battery left.
{% endexample %}

{% enddetails %}
