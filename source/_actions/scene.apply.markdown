---
title: "应用场景"
action: scene.apply
domain: scene
description: "无需先定义场景即可激活一组实体状态。"
related_actions:
  - scene.turn_on
  - scene.create
---

使用此动作可以将一组{% term entities %}设置为你选择的状态，而无需先创建场景。你直接将实体及其目标状态传递给该动作。

这适用于不需要可复用场景的一次性情况，例如只在单个自动化中出现过的灯光设置。

{% include actions/ui_header.md %}

要从自动化或脚本中应用一组状态：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **应用场景**。
6. 在 **实体状态** 中，列出实体以及你希望每个实体具有的状态。
7. _可选_：设置一个 **过渡时间**，使变化逐渐发生而不是立即发生。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。你需要在 **实体状态** 选项中列出实体。

### 用户界面中的选项

{% options_ui %}
Entities state:
  description: 实体以及你希望每个实体具有的状态。对于每个实体，设置一个状态，例如 `on` 或 `off`，或者设置一个状态以及诸如亮度或颜色等属性。
  required: true
Transition:
  description: 设备过渡到你定义的状态所需的时间（以秒为单位）。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `scene.apply`。`entities` 选项使用的格式与配置中场景的 `entities` 选项相同：

{% example %}
action: |
  action: scene.apply
  data:
    entities:
      light.tv_back_light:
        state: "on"
        brightness: 100
      light.ceiling: "off"
      media_player.sony_bravia_tv:
        state: "on"
        source: "HDMI 1"
{% endexample %}

这会调暗电视背光灯、关闭吸顶灯，并将电视切换到第一个 HDMI 输入。

### YAML 中的选项

{% options_yaml %}
entities:
  description: 实体 ID 到你希望每个实体具有的状态的映射。使用纯值（例如 `"on"`）仅表示状态，或使用包含 `state` 键以及诸如 `brightness` 或 `source` 等属性的映射。
  required: true
  type: map
transition:
  description: 设备过渡到你定义的状态所需的时间（以秒为单位）。
  required: false
  type: float
{% endoptions_yaml %}

## 谨慎须知

- 要查看实体接受哪些属性，请前往 {% my tools_states title="**设置** > **工具** > **状态**" %}。
- 只有灯具支持过渡，且灯具本身也必须支持此功能。
- 如果你想要一个出现在用户界面中并可以从仪表盘激活的可复用场景，请改为创建场景并使用[激活场景](/home-assistant/actions/scene.turn_on/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：电视打开时设置观影灯光效果

一步完成调暗背光灯、关闭吸顶灯并选择正确的电视输入。

- **触发器**：媒体播放器已打开
  - **目标**：Sony Bravia 电视
- **动作**：应用场景
  - **实体状态**：电视背光灯、吸顶灯和电视及对应的状态（参见下方 YAML）

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Set the movie lighting when the TV turns on"
    triggers:
      - trigger: media_player.turned_on
        target:
          entity_id: media_player.sony_bravia_tv
    actions:
      - action: scene.apply
        data:
          entities:
            light.tv_back_light:
              state: "on"
              brightness: 100
            light.ceiling: "off"
            media_player.sony_bravia_tv:
              state: "on"
              source: "HDMI 1"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
