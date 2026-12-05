---
title: "设置在家人员"
action: netatmo.set_persons_home
domain: netatmo
description: "将一组人员标记为在 Netatmo 室内摄像头处在家。"
related_actions:
  - netatmo.set_person_away
  - netatmo.set_camera_light
---

使用此动作将一个或多个人员标记为在 Netatmo 室内（Welcome）摄像头处在家。您提供的名称必须与摄像头已认识的人员匹配。

{% include actions/ui_header.md %}

要在自动化或脚本中将人员标记为在家：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您要控制的 Netatmo 室内摄像头。
6. 在该目标显示的动作中，在 **Netatmo** 下，选择 **Set persons at home**。
7. 输入您要标记为在家的 **Persons**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Persons:
  description: 要标记为在家的名称列表。每个名称必须与摄像头已认识的人员匹配。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `netatmo.set_persons_home`。一个基本示例如下：

{% example %}
action: |
  action: netatmo.set_persons_home
  target:
    entity_id: camera.living_room
  data:
    persons:
      - Alice
      - Bob
{% endexample %}

这会将 Alice 和 Bob 标记为在 `camera.living_room` 处在家。

### YAML 中的选项

{% options_yaml %}
persons:
  description: 要标记为在家的名称列表。每个名称必须与摄像头已认识的人员匹配。
  required: true
  type: list
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Netatmo camera" example="camera.living_room" %}

## 了解更多

- 您在 Netatmo 应用中添加并命名人员。您在此处使用的名称必须与那些已知的面孔完全匹配。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
