---
description: 有关如何在 Home Assistant 中使用 input button 辅助元素的说明。
ha_release: 2022.2
ha_domain: input_button
---

**Input button** {% term integration %} 可让你创建一个按钮{% term helper %}：这是一个你可以按下的实体，但它不会存储开启或关闭{% term state %}。由于该按钮并不绑定到某个物理设备，你可以用它从用户界面启动某些操作，例如运行脚本或触发{% term automation %}。例如，你可以创建一个按钮辅助元素来敲响门铃、重新启动某个例程，或给自己发送通知。

当你按下按钮辅助元素时，Home Assistant 会记录按下的时间戳。你的自动化可以将这次按下作为触发器，这使得按钮辅助元素成为从仪表盘启动某个动作的便捷方式。

## 配置


1. 转到 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %} 并选择 **创建辅助元素**。
2. 选择 **{% my config_flow_start domain="input_button" title="按钮" %}**。

输入按钮也可以通过 {% term "`configuration.yaml`" %} 进行配置：

```yaml
# Example configuration.yaml entry
input_button:
  ring_bell:
    name: Ring bell
    icon: mdi:bell
```

{% configuration %}
input_button:
  description: 输入的别名。允许多个条目。
  required: true
  type: map
  keys:
    name:
      description: 输入的友好名称。
      required: false
      type: string
    icon:
      description: 在前端中显示在输入元素前面的图标。
      required: false
      type: icon
{% endconfiguration %}

## 自动化示例

`input_button` 实体是无状态的，也就是说，它不能具有像普通开关实体那样的 `on` 或 `off` 状态。

每个输入按钮实体都会记录该输入按钮实体上次在 Home Assistant 用户界面中被按下或通过动作被按下的时间戳。

要在按下按钮辅助元素时运行自动化，请使用[按钮被按下](/home-assistant/triggers/button.pressed/)触发器。例如：

```yaml
triggers:
  - trigger: button.pressed
    target:
      entity_id: input_button.my_button
actions:
  - action: notify.frenck
    data:
      message: "My button has been pressed!"
```

更多详细信息和示例，请参阅[按钮被按下](/home-assistant/triggers/button.pressed/)触发器。

{% include integrations/actions.md %}

## 故障排除

### 用户界面中缺少 Button 辅助元素选项

#### 症状

当你转到 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %} 添加辅助元素时，**Button** 选项并未列出。

#### 描述

按钮辅助元素通过 [`default_config:`](/home-assistant/integrations/default_config/) 提供，该配置默认包含在你的 {% term "`configuration.yaml`" %} 中。如果你删除了 `default_config:`，该选项就不再可用。

#### 解决方案

1. 将 `input_button:` 添加到你的 {% term "`configuration.yaml`" %} 中。
2. 重启 Home Assistant。
3. 重启后，从用户界面创建你的按钮辅助元素。
