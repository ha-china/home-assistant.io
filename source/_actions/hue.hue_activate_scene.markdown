---
title: "激活场景"
action: hue.hue_activate_scene
domain: hue
description: "通过 Hue 应用中存储的分组名称和场景名称来激活 Hue 场景。"
related_actions:
  - hue.activate_scene
---

使用此动作（action）激活 Hue 场景时，需要输入其分组（房间）名称和场景名称，且必须与 Hue 应用中显示的完全一致。这主要用于旧版 V1 Hue 桥接器（圆形），因为此类桥接器不会自动创建场景实体（entity），所以无法使用标准的[场景动作](/home-assistant/integrations/scene/)或[激活 Hue 场景](/home-assistant/actions/hue.activate_scene/)动作来激活 Hue 场景。

在 V2 桥接器（方形）上，请改用[激活 Hue 场景](/home-assistant/actions/hue.activate_scene/)动作，因为它直接针对场景实体，并提供更多选项。

{% include actions/ui_header.md %}

要在自动化（automation）或脚本（script）中按名称激活场景：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Philips Hue: Activate scene**。
6. 将 **Group** 设置为房间名称，将 **Scene** 设置为场景名称，两者都必须与 Hue 应用中显示的完全一致。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Group:
  description: Hue 分组或房间的名称，与 Hue 应用中显示的完全一致。
Scene:
  description: Hue 场景的名称，与 Hue 应用中显示的完全一致。
Dynamic:
  description: 启动场景的动态调色板。这适用于支持该功能的 V2 桥接器上的场景。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `hue.hue_activate_scene`。一个基本示例如下：

{% example %}
action: |
  action: hue.hue_activate_scene
  data:
    group_name: "Living room"
    scene_name: "Energize"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
group_name:
  description: Hue 分组或房间的名称，与 Hue 应用中显示的完全一致。
  required: true
  type: string
scene_name:
  description: Hue 场景的名称，与 Hue 应用中显示的完全一致。
  required: true
  type: string
transition:
  description: 灯光达到场景状态所需的时间（以秒为单位）。
  required: false
  type: integer
dynamic:
  description: 启动场景的动态调色板。这适用于支持该功能的 V2 桥接器上的场景。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

## 其他须知

- 分组和场景名称必须与 Hue 应用中的名称完全一致，包括大小写。
- 如果没有桥接器能够激活该场景，此动作将不执行任何操作，并记录一条警告。如果场景未激活，请仔细检查名称。

{% include actions/stuck.md %}

{% include actions/related.md %}
