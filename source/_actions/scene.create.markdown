---
title: "创建场景"
action: scene.create
domain: scene
description: "即时创建一个新场景。"
related_actions:
  - scene.turn_on
  - scene.delete
  - scene.apply
---
使用此动作可以在 Home Assistant 运行期间创建场景，而无需将其添加到配置中。你可以列出 {% term entities %} 以及你希望它们具有的状态，也可以对它们当前的状态进行快照，或者将两者结合使用。

以这种方式创建的场景是临时的。当你重新加载场景或重启 Home Assistant 时，它就会消失。

快照使此动作非常适合用于这样的自动化：先让某些东西改变一段时间，然后再把一切恢复原样。

{% include actions/ui_header.md %}

要从自动化或脚本创建场景：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当……时** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **创建场景**。
6. 为新场景输入 **场景实体 ID**，使用小写字母，并用下划线代替空格。
7. 填写 **实体状态**、**实体快照**，或两者都填写。
8. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
场景实体 ID:
  description: 新场景的 ID，使用小写字母，并用下划线代替空格。该场景将以 `scene.your_id` 的形式可用。
  required: true
实体状态:
  description: 实体以及你希望每个实体具有的状态。当你明确知道自己想要的状态时使用此项。如果实体已经处于你想要存储的状态，请改用 **实体快照**。
  required: false
实体快照:
  description: 你希望将其当前状态存储到场景中的实体。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `scene.create`。一个基本示例如下：

{% example %}
action: |
  action: scene.create
  data:
    scene_id: "my_scene"
    entities:
      light.tv_back_light:
        state: "on"
        brightness: 100
      light.ceiling: "off"
{% endexample %}

这会创建 `scene.my_scene`，当你激活它时，它会将这两盏灯设置为这些状态。

要存储实体当前的状态，请改用快照：

{% example %}
action: |
  action: scene.create
  data:
    scene_id: "before"
    snapshot_entities:
      - climate.ecobee
      - light.ceiling_lights
{% endexample %}

### YAML 中的选项

{% options_yaml %}
scene_id:
  description: 新场景的 ID，使用小写字母，并用下划线代替空格。该场景将以 `scene.your_id` 的形式可用。
  required: true
  type: string
entities:
  description: 实体 ID 与你希望每个实体所具有状态之间的映射。可以使用纯值（例如 `"on"`）来仅指定状态，也可以使用带有 `state` 键以及属性（例如 `brightness`）的映射。
  required: false
  type: map
snapshot_entities:
  description: 你希望将其当前状态存储到场景中的实体 ID。
  required: false
  type: list
{% endoptions_yaml %}

## 温馨提示

- 至少设置 `entities` 或 `snapshot_entities` 中的一个。你也可以将两者结合使用，例如，存储某些实体的当前状态，同时为其他实体指定特定状态。同一个实体不能同时出现在两者中，否则动作会失败，并提示 **entities and snapshot_entities must not overlap**。
- 如果之前已使用此动作创建过具有相同 ID 的场景，则该场景会被覆盖。如果具有该 ID 的场景来自场景编辑器或 YAML，则不会发生任何事情，日志中会显示 `The scene scene.my_scene already exists`。
- `snapshot_entities` 中不存在的实体将被排除在场景之外，并且日志会为其中每个实体显示一条警告。如果没有剩余实体，则不会创建场景，也不会报错。此时日志会显示 `Empty scenes are not allowed`。
- 使用此动作创建的场景会在 [重新加载场景](/home-assistant/actions/scene.reload/) 或重启后被再次移除。要按需移除某个场景，请使用 [删除场景](/home-assistant/actions/scene.delete/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：窗户关闭后恢复房间

在关闭设备之前先存储当前状态，然后在窗户再次关闭后激活已存储的场景。

- **触发器**：窗户打开
  - **目标**：窗户
- **动作**：创建场景
  - **场景实体 ID**：`before`
  - **实体快照**：温控器和吸顶灯

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Window opened"
    triggers:
      - trigger: window.opened
        target:
          entity_id: binary_sensor.window
    actions:
      - action: scene.create
        data:
          scene_id: "before"
          snapshot_entities:
            - climate.ecobee
            - light.ceiling_lights
      - action: light.turn_off
        target:
          entity_id: light.ceiling_lights
      - action: climate.set_hvac_mode
        target:
          entity_id: climate.ecobee
        data:
          hvac_mode: "off"

  - alias: "Window closed"
    triggers:
      - trigger: window.closed
        target:
          entity_id: binary_sensor.window
    actions:
      - action: scene.turn_on
        target:
          entity_id: scene.before
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
