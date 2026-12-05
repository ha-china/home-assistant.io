---
title: "按下按钮"
action: button.press
domain: button
description: "按下按钮实体。"
---

当某个集成提供按钮实体，并且你希望自动化替你按下它时，请使用此动作。这适用于重启设备、启动更新或执行其他一次性设备操作等任务。

{% include actions/ui_header.md %}

要从自动化或脚本中按下按钮：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择要控制的对象。在 **按目标**（参见[目标](#targets)）下，选择要控制的区域、楼层、设备、标签或实体。
6. 从该目标显示的动作中，选择 **按下按钮**。
7. 选择 **保存**。

### 界面中的选项

此动作除目标外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `button.press`。基本示例如下：

{% example %}
action: |
  action: button.press
  target:
    entity_id: button.router_restart
{% endexample %}

这会按下 `button.router_restart`。

### YAML 中的选项

此动作除目标外没有其他 YAML 选项。

{% include actions/targets.md %}

## 注意事项

- 此动作仅适用于按钮实体。
- 如果按钮实体为 `unavailable`，则在实体再次可用之前，该动作无法运行。
- 按钮动作不接受额外字段。你只需选择目标。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：互联网断开时重启路由器

使用此自动化在互联网连接中断一段时间后按下重启按钮。

- **触发器**：状态变化
  - **实体**：互联网连接传感器
  - **变为**：关闭
  - **持续时间至少**：`00:10:00`
- **动作**：按下按钮
  - **目标**：路由器重启按钮

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Restart the router when the internet has been down"
    triggers:
      - trigger: state
        entity_id: binary_sensor.internet_connection
        to: "off"
        for: "00:10:00"
    actions:
      - action: button.press
        target:
          entity_id: button.router_restart
{% endexample %}

{% enddetails %}

### 自动化：在夜间运行固件更新

当设备提供更新按钮，并且你希望在安静时段运行它时，请使用此自动化。

- **触发器**：时间：03:00
- **条件**：状态
  - **实体**：花园控制器固件更新
  - **状态**：开启
- **动作**：按下按钮
  - **目标**：花园控制器更新按钮

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Run the garden controller firmware update overnight"
    triggers:
      - trigger: time
        at: "03:00:00"
    conditions:
      - condition: state
        entity_id: update.garden_controller_firmware
        state: "on"
    actions:
      - action: button.press
        target:
          entity_id: button.garden_controller_update
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
