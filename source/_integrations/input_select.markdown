---
description: 关于如何将 input select 集成接入 Home Assistant 的说明。
ha_release: 0.13
ha_domain: input_select
---

**Input select**（输入选择）{% term integration %} 集成可让你创建一个下拉列表 {% term helper %}：一个存储从你定义的选项列表中所选值的实体（entity）。由于该值不与物理设备绑定，你可以将它作为自动化、脚本和仪表盘的可选设置使用。例如，你可以创建一个下拉列表辅助元素来选择今天谁做饭、选择恒温器模式，或选择一个家居场景。

在仪表盘上，下拉列表辅助元素会显示为一个可供选择的下拉菜单。每次你选择一个新选项时，Home Assistant 都会记录一个新的 {% term state %}，你可以将其用作自动化中的触发器（trigger）或条件（condition）。你的自动化和脚本也可以更改所选选项，这使得下拉列表辅助元素成为在 UI 和自动化之间共享设置的一种便捷方式。

## 创建下拉列表辅助元素

1. 前往 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %}，然后选择 **创建辅助元素**。
2. 选择 **{% my config_flow_start domain="input_select" title="下拉列表" %}**。

输入选择也可以通过 {% term "`configuration.yaml`" %} 进行配置：

```yaml
# Example configuration.yaml entry
input_select:
  who_cooks:
    name: Who cooks today
    options:
      - Paulus
      - Anne Therese
    initial: Anne Therese
    icon: mdi:panda
  living_room_preset:
    options:
      - Visitors
      - Visitors with kids
      - Home Alone
```

{% configuration %}
  input_select:
    description: 输入的别名。允许多个条目。
    required: true
    type: map
    keys:
      options:
        description: 可供选择的选项列表。
        required: true
        type: list
      name:
        description: 输入的友好名称。
        required: false
        type: string
      initial:
        description: Home Assistant 启动时的初始值。
        required: false
        type: map
        default: options 的第一个元素
      icon:
        description: 在前端中显示在输入元素前面的图标。
        required: false
        type: icon
{% endconfiguration %}

{% note %}
由于 YAML 将[布尔值](https://yaml.org/type/bool.html)定义为等价，任何用作选项名称的 'On'、'Yes'、'Y'、'Off'、'No' 或 'N' 的变体（不区分大小写）都将被替换为 True 和 False，除非它们用引号定义。
{% endnote %}

## 恢复状态

如果你为 `initial` 设置了一个有效值，此集成将以该值作为状态启动。否则，它将恢复 Home Assistant 停止前的状态。

## 场景

在[场景（Scene）](/home-assistant/integrations/scene/)中指定目标选项非常简单：

```yaml
# Example configuration.yaml entry
scene:
  - name: Example1
    entities:
      input_select.who_cooks: Paulus
```

选项列表也可以在[场景（Scene）](/home-assistant/integrations/scene)中设置。在这种情况下，你还需要指定新的状态是什么。

```yaml
# Example configuration.yaml entry
scene:
  - name: Example2
    entities:
      input_select.who_cooks:
        options:
          - Alice
          - Bob
          - Paulus
        state: Bob
```

{% include integrations/triggers.md domain="select" %}

{% include integrations/conditions.md domain="select" %}

{% include integrations/actions.md %}

## 自动化示例

以下示例展示了在自动化中使用 `input_select.select_option` 动作：

```yaml
# Example configuration.yaml entry
automation:
  - alias: "example automation"
    triggers:
      - trigger: event
        event_type: MY_CUSTOM_EVENT
    actions:
      - action: input_select.select_option
        target:
          entity_id: input_select.who_cooks
        data:
          option: "Paulus"
```

要动态设置 `input_select` 的选项，你可以在自动化中调用 `input_select.set_options`：

```yaml
# Example configuration.yaml entry
automation:
  - alias: "example automation"
    triggers:
      - trigger: event
        event_type: MY_CUSTOM_EVENT
    actions:
      - action: input_select.set_options
        target:
          entity_id: input_select.who_cooks
        data:
          options: ["Item A", "Item B", "Item C"]
```

以双向方式使用 `input_select` 的示例，即在自动化中既被 MQTT 动作设置，又控制 MQTT 动作。

```yaml
# Example configuration.yaml entry using 'input_select' in an action in an automation
   
# Define input_select
input_select:
  thermostat_mode:
    name: Thermostat Mode
    options:
      - "auto"
      - "off"
      - "cool"
      - "heat"
    icon: mdi:target

# Automation.     
 # This automation script runs when a value is received via MQTT on retained topic: thermostatMode
 # It sets the value selector on the GUI. This selector also had its own automation when the value is changed.
- alias: "Set Thermostat Mode Selector"
  triggers:
    - trigger: mqtt
      topic: "thermostatMode"
   # entity_id: input_select.thermostat_mode
  actions:
    - action: input_select.select_option
      target:
        entity_id: input_select.thermostat_mode
      data:
        option: "{{ trigger.payload }}"

 # This automation script runs when the thermostat mode selector is changed.
 # It publishes its value to the same MQTT topic it is also subscribed to.
- alias: "Set Thermostat Mode"
  triggers:
    - trigger: state
      entity_id: input_select.thermostat_mode
  actions:
    - action: mqtt.publish
      data:
        topic: "thermostatMode"
        retain: true
        payload: "{{ states('input_select.thermostat_mode') }}"
```

## 故障排除

### 用户界面中缺少下拉列表辅助元素选项

#### 症状

当你前往 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %} 添加辅助元素时，列表中没有 **下拉列表** 选项。

#### 说明

下拉列表辅助元素通过 [`default_config:`](/home-assistant/integrations/default_config/) 提供，它默认是你的 {% term "`configuration.yaml`" %} 的一部分。如果你移除了 `default_config:`，该选项将不再可用。

#### 解决方法

1. 将 `input_select:` 添加到你的 {% term "`configuration.yaml`" %} 中。
2. 重启 Home Assistant。
3. 重启后，从用户界面创建你的下拉列表辅助元素。
