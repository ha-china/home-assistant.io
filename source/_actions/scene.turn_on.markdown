---
title: "激活场景"
action: scene.turn_on
domain: scene
description: "激活一个场景。"
related_actions:
  - scene.apply
  - scene.create
  - scene.reload
---

使用此动作来激活一个场景。场景存储了一组状态，例如哪些灯是打开的、亮度如何以及是什么颜色。激活场景会将所有这些{% term entities %}一步恢复到存储的状态。

没有关闭场景的动作。场景描述的是你想要返回的一个时刻，而不是保持开启的东西。要返回，请激活另一个场景，或者自己关闭这些实体。

{% include actions/ui_header.md %}

要从自动化或脚本中激活场景：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们在被其他东西调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择你想要激活的场景。
6. 在该目标显示的动作中，选择 **Activate scene**。
7. _可选_：设置一个 **Transition**，使变化逐渐发生而不是立即发生。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Transition:
  description: 设备过渡到场景中定义的状态所需的时长（以秒为单位）。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `scene.turn_on`。一个基本示例如下所示：

{% example %}
action: |
  action: scene.turn_on
  target:
    entity_id: scene.romantic
{% endexample %}

这会激活 `scene.romantic` 场景。

要让场景逐渐进入而不是立即切换，请添加一个过渡：

{% example %}
action: |
  action: scene.turn_on
  target:
    entity_id: scene.romantic
  data:
    transition: 2.5
{% endexample %}

### YAML 中的选项

{% options_yaml %}
transition:
  description: 设备过渡到场景中定义的状态所需的时长（以秒为单位）。
  required: false
  type: float
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 只有灯支持过渡，而且灯本身也必须支持过渡。使用过渡时，场景不必只包含灯。
- 场景状态会显示它上次被激活的时间。这样就可以在 UI 中轻松检查某个场景是否运行过。
- 要应用一组状态而不先创建场景，请使用[应用场景（Apply scene）](/home-assistant/actions/scene.apply/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当有人回家时激活场景

一旦有人到达，立即将客厅设置为温馨的样子。

- **触发器**：进入地理位置区域（Zone entered）
  - **目标**：Paulus
  - **地理位置区域**：Home
- **动作**：激活场景
  - **目标**：Romantic
  - **过渡**：2.5

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Activate the romantic scene on arrival"
    triggers:
      - trigger: zone.entered
        target:
          entity_id: person.paulus
        options:
          zone: zone.home
    actions:
      - action: scene.turn_on
        target:
          entity_id: scene.romantic
        data:
          transition: 2.5
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
