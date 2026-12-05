---
title: "将人员设为外出"
action: netatmo.set_person_away
domain: netatmo
description: "将人员标记为 Netatmo 室内摄像头的外出状态。"
related_actions:
  - netatmo.set_persons_home
  - netatmo.set_camera_light
---

使用此动作将人员标记为 Netatmo 室内（Welcome）摄像头的外出状态。如果不提供姓名，则整个住宅将被标记为无人。

{% include actions/ui_header.md %}

要从自动化或脚本中将人员标记为外出：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要控制的 Netatmo 室内摄像头。
6. 在该目标显示的动作中，在 **Netatmo** 下，选择 **Set person away**。
7. _可选_：输入您想要标记为外出的 **Person**。留空则将整个住宅标记为无人。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Person:
  description: 要标记为外出的人员姓名。必须与摄像头已知的人员匹配。留空则将整个住宅标记为无人。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `netatmo.set_person_away`。一个基本示例如下：

{% example %}
action: |
  action: netatmo.set_person_away
  target:
    entity_id: camera.living_room
  data:
    person: Bob
{% endexample %}

这会将 `camera.living_room` 中的 Bob 标记为外出。

### YAML 中的选项

{% options_yaml %}
person:
  description: 要标记为外出的人员姓名。必须与摄像头已知的人员匹配。省略则将整个住宅标记为无人。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Netatmo camera" example="camera.living_room" %}

## 了解更多

- 如果您将人员留空，整个住宅将被标记为无人，而不是将单个人员标记为外出。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
