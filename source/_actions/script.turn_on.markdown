---
title: "打开脚本"
action: script.turn_on
domain: script
description: "运行脚本中定义的一系列动作。"
related_actions:
  - script.turn_off
  - script.toggle
  - script.reload
---

使用此动作来启动脚本。脚本会运行为其定义的一系列动作。

启动脚本的一方不会等待脚本运行完成。脚本在后台启动，启动它的自动化或脚本会立即继续执行。如果您想等待脚本运行完成，请改为直接以 `script.your_script_name` 的形式调用脚本。完整对比请参阅[等待脚本完成](/home-assistant/docs/script/#waiting-for-a-script-to-complete)。

{% include actions/ui_header.md %}

要从自动化或脚本中运行脚本：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择您想要运行的脚本。
6. 在该目标显示的动作中，在**脚本**下，选择**打开脚本**。
7. 选择**保存**。

### UI 中的选项

此动作除了目标之外没有其他附加选项。若要从 UI 向脚本传递值，请改为将脚本本身添加为动作。其[字段](/home-assistant/docs/script/#fields)随后会显示为输入项。在 YAML 中，您可以使用 `variables` 传递值，如下所示。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `script.turn_on`。基本示例如下：

{% example %}
action: |
  action: script.turn_on
  target:
    entity_id: script.notify_pushover
{% endexample %}

这会启动 `script.notify_pushover` 脚本。

如果脚本需要变量，请在 `variables` 选项中传递它们：

{% example %}
action: |
  action: script.turn_on
  target:
    entity_id: script.notify_pushover
  data:
    variables:
      title: "State change"
      message: "The light is on!"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
variables:
  description: The variables to pass to the script. Each key becomes a variable that the script can use in its templates.
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 如果脚本已经在运行，接下来会发生什么取决于其[脚本模式](/home-assistant/docs/script/#script-modes)。例如，处于单一（single）模式的脚本会记录警告，并且不会启动第二次运行。
- 脚本中的错误不会阻止启动它的自动化或脚本，因为两者是分开运行的。
- 如果您同时指定多个脚本，它们会依次启动。启动顺序是 Home Assistant 加载它们的顺序，而不是您列出的顺序。如果顺序很重要，请为每个脚本使用单独的**打开脚本**动作。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当灯打开时通过脚本发送通知

复用通知脚本并向其传递消息，同时不阻塞自动化的其余部分。

- **触发器**：灯已打开
  - **目标**：卧室灯
- **动作**：脚本：打开脚本
  - **目标**：Notify Pushover

要通过此动作传递标题和消息，请按如下所示在 YAML 中编辑该动作。

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Notify when the bedroom light turns on"
    triggers:
      - trigger: light.turned_on
        target:
          entity_id: light.bedroom
    actions:
      - action: script.turn_on
        target:
          entity_id: script.notify_pushover
        data:
          variables:
            title: "State change"
            message: "The light is on!"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
