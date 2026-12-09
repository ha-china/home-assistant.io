---
description: 关于如何将 Input text 集成接入 Home Assistant 的说明。
ha_release: 0.53
ha_domain: input_text
---

**Input text**（输入文本）{% term integration %} 让您可以创建一个文本 {% term helper %}：一个存储您可自行设置的文本值的实体（entity）。由于该值不与物理设备绑定，您可以将其作为自动化、脚本和仪表盘的可调节文本设置。例如，您可以创建一个文本辅助元素来存储状态消息、名称或代码。它还可以设置为密码模式，在您输入时隐藏文本。

在仪表盘上，文本辅助元素显示为一个可输入的文本框。每次值发生变化时，Home Assistant 都会记录一个新的 {% term state %}，您可以在自动化中将其用作触发器（trigger）或条件（condition）。您的自动化和脚本也可以更改该值，这使文本辅助元素成为在 UI 和自动化之间共享设置的便捷方式。

## 创建文本辅助元素

创建文本辅助元素的首选方式是通过用户界面。

1. 前往 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %}，然后选择 **创建辅助元素**。
2. 选择 **{% my config_flow_start domain="input_text" title="文本" %}**。

也可以通过 {% term "`configuration.yaml`" %} 进行配置：

```yaml
# Example configuration.yaml entries
input_text:
  text1:
    name: Text 1
    initial: Some Text
  text2:
    name: Text 2
    min: 8
    max: 40
  text3:
    name: Text 3
    pattern: "[a-fA-F0-9]*"
  text4:
    name: Text 4
    mode: password
```

{% configuration %}
  input_text:
    description: 输入的别名。允许多个条目。
    required: true
    type: map
    keys:
      name:
        description: 文本输入的友好名称。
        required: false
        type: string
      min:
        description: 文本值的最小长度。
        required: false
        type: integer
        default: 0
      max:
        description: 文本值的最大长度。255 是实体状态允许的最大字符数。
        required: false
        type: integer
        default: 100
      initial:
        description: Home Assistant 启动时的初始值。
        required: false
        type: string
      icon:
        description: 在前端中显示在输入元素前面的图标。
        required: false
        type: icon
      pattern:
        description: 用于客户端验证的正则表达式模式。
        required: false
        type: string
        default: empty
      mode:
        description: 可以指定 `text` 或 `password`。类型为 "password" 的元素为用户提供了一种安全输入值的方式。
        required: false
        type: string
        default: text
{% endconfiguration %}

## 恢复状态

如果您为 `initial` 设置了有效值，此集成将以该值作为状态启动。否则，它将恢复 Home Assistant 停止前的状态。

## 场景

要在[场景（Scene）](/home-assistant/integrations/scene/)中设置 input_text 的状态：

```yaml
# Example configuration.yaml entry
scene:
  - name: Example1
    entities:
      input_text.example: Hello!
```

{% include integrations/triggers.md domain="text" %}

{% include integrations/conditions.md domain="text" %}

{% include integrations/actions.md %}

## 自动化示例

以下是在自动化的动作（action）中使用 `input_text` 的示例。

```yaml
# Example configuration.yaml entry using 'input_text' in an action in an automation
input_select:
  scene_bedroom:
    name: Scene
    options:
      - Select
      - Concentrate
      - Energize
      - Reading
      - Relax
      - 'OFF'
    initial: "Select"
input_text:
  bedroom:
    name: Brightness
    
automation:
  - alias: "Bedroom Light - Custom"
    triggers:
      - trigger: state
        entity_id: input_select.scene_bedroom
    actions:
      - action: input_text.set_value
        target:
          entity_id: input_text.bedroom
        data:
          value: "{{ states('input_select.scene_bedroom') }}"
```

## 故障排除

### 用户界面中缺少文本辅助元素选项

#### 症状

当您前往 **{% my helpers title="设置 > 设备与服务 > 辅助元素" %}** 添加辅助元素时，列表中没有 **文本** 选项。

#### 说明

文本辅助元素通过 [`default_config:`](/home-assistant/integrations/default_config/) 提供，它默认是您 {% term "`configuration.yaml`" %} 的一部分。如果您移除了 `default_config:`，该选项将不再可用。

#### 解决方法

1. 在您的 {% term "`configuration.yaml`" %} 中添加 `input_text:`。
2. 重启 Home Assistant。
3. 重启后，从用户界面创建您的文本辅助元素。
