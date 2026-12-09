---
description: 场景（Scene）可以一步将一组实体设置为保存的状态。了解场景集成提供了什么功能、如何在 YAML 中定义场景，以及如何在自动化中使用场景。
ha_release: 0.15
ha_domain: scene
related:
  - docs: /docs/scene/
    title: 场景
---

**场景**（Scenes）{% term integration %} 让您可以在 Home Assistant 中使用{% term scenes %}。场景存储您希望一组{% term entities %}具有的状态，并在激活时一步将它们重新设置。例如，“电影之夜”场景可以调暗电视背光、关闭吸顶灯，并将电视切换到正确的输入源。

每个场景都是一个{% term entity %}，例如 `scene.movie_night`。您可以从仪表盘、自动化或脚本中激活它，也可以在它被激活时启动一个自动化。

要创建场景，请使用[场景编辑器](/home-assistant/docs/scene/#creating-a-scene-in-the-scene-editor)。要了解场景是什么以及何时使用它们，请参阅[场景](/home-assistant/docs/scene/)。

{% my scenes badge %}

## 来自其他集成的场景

一些集成，例如 [Philips Hue](/home-assistant/integrations/hue/)、[MQTT](/home-assistant/integrations/mqtt/) 和 [KNX](/home-assistant/integrations/knx/)，提供它们自己的场景。这些场景也是场景实体，您可以用相同的方式激活它们。当您激活其中一个时，Home Assistant 会通知该集成去激活它，由该集成或设备决定发生什么变化。这就是为什么您无法在场景编辑器中更改这些场景。您需要在集成管理其场景的地方管理它们。例如，您在 Hue 应用中创建 [Hue 场景](/home-assistant/integrations/hue/#scenes)，在 KNX 面板或 YAML 中创建 [KNX 场景](/home-assistant/integrations/knx/#scene)，在 YAML 中或通过 MQTT 发现创建 [MQTT 场景](/home-assistant/integrations/scene.mqtt/)。

## 场景的状态

场景没有开或关的状态。激活场景会设置其实体的状态，但之后没有东西可以关闭。要回到之前的状态，请激活另一个场景，或者先用[**创建场景**](/home-assistant/actions/scene.create/)保存当前状态。

场景实体的状态是场景上次被激活的日期和时间。Home Assistant 会在重启后保留它。

<p class='img'>
<img src='/home-assistant/images/integrations/scene/state_scene.png' alt='Screenshot showing the state of a scene entity in the States tab of Tools.' />
截图显示在 {% my tools_states title="**Settings** > **Tools** > **States**" %} 中场景实体的状态
</p>

此外，该实体还可能具有以下状态：

- **不可用**（Unavailable）：实体当前不可用。
- **未知**（Unknown）：状态尚不清楚。

来自场景编辑器、YAML 或**创建场景**动作的场景具有以下属性：

- `entity_id`：场景中的实体。
- `id`：场景的唯一 ID（如果它有 ID 的话）。

## 在 YAML 中定义场景

您在场景编辑器中创建的场景存储在 `scenes.yaml` 文件中。您也可以自己用 YAML 编写场景，例如，直接写在您的 {% term "`configuration.yaml`" %} 文件中。只有 `scenes.yaml` 中的场景才能在场景编辑器中编辑。

在 `entities` 下，您列出实体应具有的状态，而不是达到这些状态的动作：

```yaml
# Example configuration.yaml entry
scene:
  - name: "Romantic"
    icon: "mdi:flower-tulip"
    entities:
      light.tv_back_light: "on"
      light.ceiling:
        state: "on"
        brightness: 200
        color_mode: "xy"
        xy_color:
          - 0.33
          - 0.66
  - name: "Movies"
    entities:
      light.tv_back_light:
        state: "on"
        brightness: 125
      light.ceiling: "off"
      media_player.sony_bravia_tv:
        state: "on"
        source: "HDMI 1"
  - name: "Standard"
    entities:
      light.tv_back_light:
        state: "off"
      light.ceiling:
        state: "on"
        brightness: 125
        color_mode: "white"
```

{% configuration %}
id:
  description: 场景的唯一 ID。您在场景编辑器中创建的场景会自动获得一个。没有 ID，您就无法在场景编辑器中编辑该场景，也无法在 UI 中更改场景实体的设置，例如其区域或类别。
  required: false
  type: string
name:
  description: 场景的友好名称。
  required: true
  type: string
icon:
  description: 场景的图标。
  required: false
  type: string
entities:
  description: 要控制的实体及其期望的状态。
  required: true
  type: map
{% endconfiguration %}

有两种方式定义实体的状态：

- 仅状态
  - 例如，`light.tv_back_light: "on"`。
- 带属性的状态
  - 例如，灯的亮度和颜色。在实体下方添加 `state` 和属性。要查找实体的属性，请前往 {% my tools_states title="**Settings** > **Tools** > **States**" %}。

### 在场景编辑器中编辑 YAML 场景

如果您在另一个 YAML 文件中编写了场景，例如直接写在您的 {% term "`configuration.yaml`" %} 文件中，您可以将其移动到 `scenes.yaml`，以便在场景编辑器中编辑它。您的 `configuration.yaml` 文件通过 `scene: !include scenes.yaml` 加载 `scenes.yaml`。这一行默认是存在的。请检查您的 `configuration.yaml` 文件中是否有它，如果缺失，请添加它。如果您的 `configuration.yaml` 文件中已经有一个用于其他场景的 `scene:` 部分，请给该部分加上标签，例如 `scene manual:`，因为每个键只能使用一次。

1. 将场景从其旧文件复制到 `scenes.yaml`。
   - `scenes.yaml` 是一个列表，所以每个场景都以 `-` 开头。
2. 给场景一个 `id`。`id` 可以是任何文本，只要没有其他场景使用它：

   ```yaml
   # Example scenes.yaml entry
   - id: "romantic"
     name: "Romantic"
     entities:
       light.tv_back_light: "on"
       light.ceiling:
         state: "on"
         brightness: 200
         color_mode: "xy"
         xy_color:
           - 0.33
           - 0.66
   ```

3. 从其旧文件中删除该场景。
   - 如果您把它留在那里，Home Assistant 会加载两份副本，您就会有两个相同的场景。
4. [重新加载场景](#reloading-scenes)。
   - 结果：该场景会出现在场景编辑器中，您可以在那里编辑它。

{% note %}
当您在编辑器中保存场景时，`scenes.yaml` 中的注释会丢失。
{% endnote %}

## 重新加载场景

在 YAML 中更改场景后，您无需重启 Home Assistant 即可应用更改：

- 前往 {% my tools_yaml title="**Settings** > **Tools** > **YAML**" %}，在 **YAML configuration reloading** 下选择 **Scenes**。
- 在自动化或脚本中，使用[**重新加载场景**](/home-assistant/actions/scene.reload/)动作。

重新加载还会删除您通过**创建场景**动作创建的场景。

{% include integrations/triggers.md %}

{% include integrations/actions.md %}

## 场景自动化示例

以下示例展示了如何在自动化中使用场景。

{% include docs/paste_yaml_tip.md %}

### 自动化：有人回家时缓慢激活场景

当 Sweetheart 回家时，此自动化会激活 Romantic 场景。灯光会在 2.5 秒内逐渐过渡到新状态，而不是瞬间全部改变。过渡仅对支持过渡的灯有效。场景中的其他实体会立即改变。

- **触发器**：进入地理区域
  - **目标**：Sweetheart
  - **地理区域**：Home
- **动作**：激活场景
  - **目标**：Romantic
  - **过渡时间**：2.5

{% details "YAML example for activating a scene with a transition" %}

{% example %}
automation: |
  - alias: "Activate the romantic scene when Sweetheart comes home"
    triggers:
      - trigger: zone.entered
        target:
          entity_id: device_tracker.sweetheart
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

### 自动化：窗户打开时关闭设备，之后恢复它们

这两个自动化协同工作。当窗户打开时，第一个自动化将温控器和吸顶灯的当前状态保存到一个新场景中，然后将它们关闭。当窗户关闭时，第二个自动化激活该场景，一切恢复原状。

- 自动化 1
  - **触发器**：窗户打开
    - **目标**：窗户
  - **动作**：创建场景
    - **场景实体 ID**：`before`
    - **实体快照**：温控器和吸顶灯
  - **动作**：关闭灯
    - **目标**：吸顶灯
  - **动作**：设置温控器 HVAC 模式
    - **目标**：温控器
    - **HVAC 模式**：关闭
- 自动化 2
  - **触发器**：窗户关闭
    - **目标**：窗户
  - **动作**：激活场景
    - **目标**：`scene.before`

{% details "YAML example for saving and restoring states with a window" %}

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

## 故障排除

<a id="scene-doesnt-open-in-the-scene-editor"></a>

{% details "Scene doesn't open in the scene editor" %}

### 症状：选择场景没有任何反应

在 {% my scenes title="**Settings** > **Automations & scenes** > **Scenes**" %} 中，选择场景没有任何反应。该行显示 {% icon "mdi:pencil-off" %}，并带有 **Only scenes defined in scenes.yaml are editable.**，其菜单中的 **Rename**、**Duplicate** 和 **Delete** 呈灰色不可用。

#### 描述

该场景没有 `id`，因此场景编辑器无法打开它。这适用于没有 `id` 的 YAML 场景、来自其他集成的场景，以及通过**创建场景**动作创建的临时场景。

#### 解决方法

- 对于 YAML 中的场景，将其移动到 `scenes.yaml`，并给它一个 `id`。具体步骤请参阅[在场景编辑器中编辑 YAML 场景](#editing-a-yaml-scene-in-the-scene-editor)。
- 对于来自其他集成的场景，请在该集成管理其场景的地方更改它，例如在 Hue 应用或 KNX 面板中。详情请参阅[来自其他集成的场景](#scenes-from-other-integrations)。
- 通过**创建场景**创建的临时场景无法编辑。要更改它，请使用相同的**场景实体 ID** 再次运行**创建场景**。

{% enddetails %}

<a id="scene-cant-be-edited-in-the-scene-editor"></a>

{% details "Scene can't be edited in the scene editor" %}

### 症状：“Only scenes in scenes.yaml are editable”

当您打开场景时，场景编辑器显示 **Only scenes in scenes.yaml are editable.**

#### 描述

该场景有 `id`，但它不在 `scenes.yaml` 文件中，例如，因为它直接写在您的 `configuration.yaml` 文件中。场景编辑器只能编辑 `scenes.yaml` 中的场景。

#### 解决方法

- 要在场景编辑器中编辑该场景，请将其移动到 `scenes.yaml`。具体步骤请参阅[在场景编辑器中编辑 YAML 场景](#editing-a-yaml-scene-in-the-scene-editor)。
- 要将场景保留在其文件中，请在该文件中更改它，然后[重新加载场景](#reloading-scenes)。

{% enddetails %}

<a id="scene-changes-in-yaml-dont-take-effect"></a>

{% details "Changes to a scene in YAML don't take effect" %}

### 症状：激活场景仍然设置旧状态

您在 YAML 中更改了场景，但激活场景时仍然设置旧状态。

#### 描述

Home Assistant 在启动时或您重新加载场景时从 YAML 读取场景。

#### 解决方法

[重新加载场景](#reloading-scenes)，或重启 Home Assistant。

{% enddetails %}

<a id="create-scene-does-nothing-scene-would-be-empty"></a>

{% details "Create scene does nothing: the scene would be empty" %}

### 症状：没有创建场景，也没有错误

您运行了**创建场景**动作，但没有创建场景，也没有错误。日志显示 `Empty scenes are not allowed`，通常在此之前会出现一条或多条类似 `Entity light.ceiling_lights does not exist and therefore cannot be snapshotted` 的警告。

#### 描述

**创建场景**会跳过**实体快照**中不存在的每个实体，例如由于实体 ID 拼写错误，或实体已被重命名或删除。如果没有剩余实体，且**实体状态**为空，则场景将为空，因此该动作不会创建它。

如果只有部分实体不存在，场景仍会创建，但不包含这些实体。

#### 解决方法

1. 检查**实体快照**中的实体 ID。要查找当前的实体 ID，请前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %}。
2. 修正动作中的实体 ID，然后再次运行它。

{% enddetails %}

<a id="create-scene-does-nothing-scene-already-exists"></a>

{% details "Create scene does nothing: the scene already exists" %}

### 症状：场景未被创建或更改

您运行了**创建场景**动作，但场景未被创建或更改。日志显示 `The scene scene.my_scene already exists`。

#### 描述

具有该 ID 的场景已存在于场景编辑器或 YAML 中。**创建场景**只替换它自己创建的场景。

#### 解决方法

使用不同的**场景实体 ID**。

{% enddetails %}

<a id="create-scene-fails-entities-overlap"></a>

{% details "Create scene fails: entities and snapshot_entities must not overlap" %}

### 症状：“entities and snapshot_entities must not overlap”

**创建场景**动作失败，错误消息显示 **entities and snapshot_entities must not overlap**。

#### 描述

同一个实体同时出现在**实体状态**和**实体快照**中。一个场景只能为每个实体存储一个状态。

#### 解决方法

从两个字段之一中移除该实体。

{% enddetails %}

<a id="delete-scene-fails-not-created-with-create-scene"></a>

{% details "Delete scene fails: the scene wasn't created with Create scene" %}

### 症状：“The scene scene.my_scene is not created with action scene.create”

**删除场景**动作失败，并显示 **The scene scene.my_scene is not created with action `scene.create`.**

#### 描述

**删除场景**只删除通过**创建场景**动作创建的场景。此场景来自场景编辑器或 YAML。

#### 解决方法

- 对于来自场景编辑器的场景，请在场景编辑器中删除它。
- 对于 YAML 中的场景，请从 YAML 文件中移除它，然后[重新加载场景](#reloading-scenes)。

{% enddetails %}

<a id="delete-scene-fails-scene-from-another-integration"></a>

{% details "Delete scene fails: the scene is from another integration" %}

### 症状：“scene.my_scene is not a valid entity ID of a scene”

**删除场景**动作失败，并显示 **scene.my_scene is not a valid entity ID of a scene.**

#### 描述

该场景来自另一个集成，例如 Hue、KNX 或 MQTT。**删除场景**只删除通过**创建场景**动作创建的场景。

#### 解决方法

在该集成管理其场景的地方删除该场景，例如在 Hue 应用中。详情请参阅[来自其他集成的场景](#scenes-from-other-integrations)。

{% enddetails %}
