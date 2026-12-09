---
title: "定义变量"
building_block: variables
category: variables
description: "设置自动化或脚本后续步骤可以使用的变量。"
related_building_blocks:
  - if
  - choose
---

**定义变量**构建模块会设置变量，供后续步骤中的模板使用。当你想为某个值起一个清晰的名称，或者只需计算一次并在多个步骤中使用时，可以使用它。关于整个脚本都可以使用的变量，请参考[脚本变量](/home-assistant/integrations/script/#variables)。

## 在用户界面中使用此构建模块

1. 前往 {% my automations title="**设置** > **自动化与场景**" %} 并选择一个自动化。要编辑脚本，请前往**脚本**标签页并选择该脚本。
2. 在自动化的**然后执行**部分，或脚本的**序列**部分，选择**添加动作**。
3. 选择**模块**，然后选择**定义变量**。
   - 结果：该构建模块将以 YAML 形式打开。
4. 在 `variables` 下，以名称和值的形式输入每个变量，例如 `brightness: 100`。
5. 选择**保存**。

### 用户界面中的选项

此构建模块在用户界面中没有选项。你需要以 YAML 形式输入变量。

## 在 YAML 中使用此构建模块

在 YAML 中，使用 `variables`。此示例设置了两个变量，并在下一步中使用它们：

{% example %}
action: |
  - alias: "Set variables"
    variables:
      entities:
        - light.kitchen
        - light.living_room
      brightness: 100
  - alias: "Control lights"
    action: light.turn_on
    target:
      entity_id: "{{ entities }}"
    data:
      brightness: "{{ brightness }}"
{% endexample %}

变量的值可以是一个模板：

{% example %}
action: |
  - alias: "Set a templated variable"
    variables:
      blind_state_message: "The blind is {{ states('cover.blind') }}."
  - alias: "Notify about the state of the blind"
    action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "{{ blind_state_message }}"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
variables:
  description: The variables to set, as names and values. Values can be templates.
  required: true
  type: map
{% endoptions_yaml %}

## 了解更多

- 如果之前已定义过同名变量，**定义变量**会更改其值。这在其他构建模块（如**如果-那么**）内部也同样有效。
- 如果之前没有定义过该名称的变量，则该变量在本次自动化或脚本运行的其余部分中可用。

## 示例

### 脚本：统计在家的人数

此脚本开始时将 `people` 设置为 `0`。如果 Paulus 在家，**如果-那么**内部的**定义变量**步骤会将其加 1。在**如果-那么**之后，`people` 仍保留新值。

{% details "YAML example" %}

{% example %}
script: |
  sequence:
    # Set the people variable to a default value
    - variables:
        people: 0
    # Try to increment people if Paulus is home
    - if:
        - condition: state
          entity_id: device_tracker.paulus
          state: "home"
      then:
        - variables:
            people: "{{ people + 1 }}"
            paulus_home: true
        # "People at home: 1"
        - action: notify.notify
          data:
            message: "People at home: {{ people }}"
    # Variable value is now updated
    # "People at home: 1 (including Paulus)"
    - action: notify.notify
      data:
        message: >
          People at home: {{ people }}
          {% if paulus_home is defined %}(including Paulus){% endif %}
{% endexample %}

{% enddetails %}
