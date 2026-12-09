---
description: 关于如何将卷帘（cover）集成到 Home Assistant 的说明。
ha_release: 0.27
ha_domain: cover
related:
  - docs: /docs/configuration/customizing-entities/
    title: 自定义设备
  - docs: /dashboards/
    title: 仪表盘
---

Home Assistant 可以为您提供一个界面，用于控制卷帘、百叶窗和车库门等遮盖物（cover）。

{% include integrations/building_block_integration.md %}

## 卷帘状态

卷帘可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储该状态时所用的状态值。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态值。

- **正在打开**（`opening`）：卷帘正在打开以到达设定位置。
- **已打开**（`open`）：卷帘已到达打开位置。
- **正在关闭**（`closing`）：卷帘正在关闭以到达设定位置。
- **已关闭**（`closed`）：卷帘已到达关闭位置。
- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

卷帘的设备类型决定了每种状态所显示的图标。所有设备类型的状态标签都是相同的。

## 设备类型

设备类型（device class）告诉 Home Assistant 一个实体是哪种卷帘，例如车库门或窗帘。Home Assistant 使用设备类型来选择图标以及打开和关闭按钮上的箭头。在更多信息对话框中，它会据此选择卷帘的图形。例如，具有 **Garage** 设备类型的卷帘会显示车库门。门、窗、风阀以及没有设备类型的卷帘会显示一个普通面板。当您控制卷帘的倾斜角度时，对话框会为每种设备类型显示叶片。设备类型还决定了您可以在哪里使用该卷帘，例如在触发器和条件中、在 [Assist](/home-assistant/voice_control/) 中、在[安全仪表盘](/home-assistant/dashboards/dashboards/#security-dashboard)上，或在语音助手中。如果卷帘没有出现在您期望的位置，请检查它的设备类型。

提供该卷帘的集成会设置设备类型。当您使用[模板辅助元素](/home-assistant/integrations/template/)自行创建卷帘时，由您选择设备类型。

### 自动化和模板中的设备类型

- 自动化：大多数设备类型都有自己的触发器和条件，例如[车库门已打开](/home-assistant/triggers/garage_door.opened/)。在您的卷帘中，这些触发器和条件只会列出具有该设备类型的卷帘。下面的列表显示了每种设备类型的触发器和条件。风阀和没有设备类型的卷帘则没有。
- 模板：设备类型是实体的 `device_class` 属性。请使用存储的值，例如 `garage`。例如，您可以[按设备类型查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类型列表

没有设备类型的卷帘是通用卷帘，显示 {% icon "mdi:dock-top" %}。

每一项都显示了您在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储该设备类型时所用的值。图标显示的是打开状态的卷帘。如果该设备类型有自己的触发器和条件，它们会列在该项下方。

- {% icon "mdi:awning" %} **Awning**（`awning`）：遮阳篷，例如窗户、门或露台的外部可伸缩遮篷。
  - 触发器：[遮阳篷已关闭](/home-assistant/triggers/cover.awning_closed/)、[遮阳篷已打开](/home-assistant/triggers/cover.awning_opened/)
  - 条件：[遮阳篷处于关闭状态](/home-assistant/conditions/cover.awning_is_closed/)、[遮阳篷处于打开状态](/home-assistant/conditions/cover.awning_is_open/)
- {% icon "mdi:blinds-horizontal" %} **Blind**（`blind`）：百叶窗，由相互连接的叶片组成，可以展开或收起以遮盖开口，也可以倾斜以部分遮盖开口，例如窗户百叶窗。
  - 触发器：[百叶窗已关闭](/home-assistant/triggers/cover.blind_closed/)、[百叶窗已打开](/home-assistant/triggers/cover.blind_opened/)
  - 条件：[百叶窗处于关闭状态](/home-assistant/conditions/cover.blind_is_closed/)、[百叶窗处于打开状态](/home-assistant/conditions/cover.blind_is_open/)
- {% icon "mdi:curtains" %} **Curtain**（`curtain`）：窗帘或帷幔，通常是悬挂在窗户或门上方、可以拉开的织物。
  - 触发器：[窗帘已关闭](/home-assistant/triggers/cover.curtain_closed/)、[窗帘已打开](/home-assistant/triggers/cover.curtain_opened/)
  - 条件：[窗帘处于关闭状态](/home-assistant/conditions/cover.curtain_is_closed/)、[窗帘处于打开状态](/home-assistant/conditions/cover.curtain_is_open/)
- {% icon "mdi:circle" %} **Damper**（`damper`）：用于减少气流、声音或光线的机械风阀。
- {% icon "mdi:door-open" %} **Door**（`door`）：提供进入某个区域通道的门。
  - 触发器：[门已关闭](/home-assistant/triggers/door.closed/)、[门已打开](/home-assistant/triggers/door.opened/)
  - 条件：[门处于关闭状态](/home-assistant/conditions/door.is_closed/)、[门处于打开状态](/home-assistant/conditions/door.is_open/)
- {% icon "mdi:garage-open" %} **Garage**（`garage`）：提供进入车库通道的车库门。在 **Show as** 下，此类型称为 **Garage door**。
  - 触发器：[车库门已关闭](/home-assistant/triggers/garage_door.closed/)、[车库门已打开](/home-assistant/triggers/garage_door.opened/)
  - 条件：[车库门处于关闭状态](/home-assistant/conditions/garage_door.is_closed/)、[车库门处于打开状态](/home-assistant/conditions/garage_door.is_open/)
- {% icon "mdi:gate-open" %} **Gate**（`gate`）：大门。大门位于建筑物外部，通常是围栏的一部分。
  - 触发器：[大门已关闭](/home-assistant/triggers/gate.closed/)、[大门已打开](/home-assistant/triggers/gate.opened/)
  - 条件：[大门处于关闭状态](/home-assistant/conditions/gate.is_closed/)、[大门处于打开状态](/home-assistant/conditions/gate.is_open/)
- {% icon "mdi:roller-shade" %} **Shade**（`shade`）：卷帘，由连续的材料平面或相互连接的蜂窝组成，可以在开口上方展开或收起，例如窗户卷帘。
  - 触发器：[卷帘已关闭](/home-assistant/triggers/cover.shade_closed/)、[卷帘已打开](/home-assistant/triggers/cover.shade_opened/)
  - 条件：[卷帘处于关闭状态](/home-assistant/conditions/cover.shade_is_closed/)、[卷帘处于打开状态](/home-assistant/conditions/cover.shade_is_open/)
- {% icon "mdi:window-shutter-open" %} **Shutter**（`shutter`）：百叶门，由相互连接的叶片组成，可以升起或降下以遮盖开口，例如窗户或门的卷帘门。有些百叶门，例如某些室内或室外窗户百叶门，会向外或向内摆动以遮盖开口，或者可以倾斜以提供部分遮盖。
  - 触发器：[百叶门已关闭](/home-assistant/triggers/cover.shutter_closed/)、[百叶门已打开](/home-assistant/triggers/cover.shutter_opened/)
  - 条件：[百叶门处于关闭状态](/home-assistant/conditions/cover.shutter_is_closed/)、[百叶门处于打开状态](/home-assistant/conditions/cover.shutter_is_open/)
- {% icon "mdi:window-open-variant" %} **Window**（`window`）：可以打开、关闭或倾斜的物理窗户。
  - 触发器：[窗户已关闭](/home-assistant/triggers/window.closed/)、[窗户已打开](/home-assistant/triggers/window.opened/)
  - 条件：[窗户处于关闭状态](/home-assistant/conditions/window.is_closed/)、[窗户处于打开状态](/home-assistant/conditions/window.is_open/)

### 更改卷帘的设备类型

如果卷帘显示的类型不正确，例如显示为窗户而不是车库门，您可以更改它的设备类型。

只有当卷帘具有唯一 ID 时，您才能在 UI 中更改设备类型。没有唯一 ID 的卷帘会在其实体设置中显示一条消息来代替。对于这类卷帘，您可以通过[自定义](/home-assistant/docs/configuration/customizing-entities/#customizing-an-entity-in-yaml)在 YAML 中更改设备类型。

1. 前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %} 并选择该卷帘。
2. 在右上角，选择 **Settings** {% icon "mdi:cog-outline" %}。
3. 在 **Show as** 下，选择与您的设备匹配的类型。
4. 选择 **Update**。
   - 结果：该卷帘在触发器和仪表盘中将显示为新类型。

## 在更多信息对话框中控制卷帘

更多信息对话框会显示卷帘的图形，该图形同时也是控制器。
图形取决于卷帘的[设备类型](#device-class)。

要在更多信息对话框中控制卷帘：

1. 在仪表盘上，选择该卷帘。
   - 结果：更多信息对话框打开。
2. 如果卷帘同时具有位置和倾斜位置，请选择您想要控制的内容。
   - 要移动卷帘，请选择 **Position** {% icon "mdi:arrow-up-down" %}。
   - 要倾斜叶片，请选择 **Tilt position** {% icon "mdi:angle-acute" %}。
   - 图形、按钮和常用位置随后将控制您所选的内容。
3. 使用图形或按钮移动卷帘。
   - 要到达某个位置，请在图形上选择该位置。
   - 要从当前位置移动卷帘，请在图形上拖动。拖动时，对话框会显示新位置和当前位置。
   - 如果卷帘只能打开和关闭，请将手柄拖过一半然后松开。或者选择图形的另一半。超过一半时，对话框会显示 **Opens on release** 或 **Closes on release**。
   - 您也可以选择 **Open**、**Stop** 或 **Close**。对话框只显示该卷帘支持的按钮。
   - 结果：对话框显示状态，例如 **Opening**。在其下方，在卷帘到达位置或停止之前，会显示 **Requested** 以及您选择的位置。例如，**Requested 40%**。
   - 如果卷帘只能打开和关闭，则会显示 **Requested open** 或 **Requested closed**。
4. 要使用常用位置或常用倾斜位置，请选择按钮下方的常用项。
   - 常用位置仅适用于具有唯一 ID 且可以设置位置或倾斜位置的卷帘。默认情况下，常用位置为 0%、25%、75% 和 100%。
   - [卷帘常用位置](/home-assistant/dashboards/features/#cover-favorite-positions)和[卷帘常用倾斜位置](/home-assistant/dashboards/features/#cover-favorite-tilt-positions)卡片功能使用相同的常用位置。
   - 要更改常用位置，请参阅[更改卷帘的常用位置](#changing-the-favorite-positions-of-a-cover)。

## 更改卷帘的常用位置

更多信息对话框中的常用位置可让您一步将卷帘移动到某个位置或倾斜位置。
[卷帘常用位置](/home-assistant/dashboards/features/#cover-favorite-positions)和[卷帘常用倾斜位置](/home-assistant/dashboards/features/#cover-favorite-tilt-positions)卡片功能使用相同的常用位置。

前提条件：

- 您是管理员。
- 该卷帘具有唯一 ID，并且可以设置位置或倾斜位置。

要更改卷帘的常用位置：

1. 在仪表盘上，选择该卷帘。
   - 结果：更多信息对话框打开。
2. 如果卷帘同时具有位置和倾斜位置，请选择 **Position** {% icon "mdi:arrow-up-down" %} 或 **Tilt position** {% icon "mdi:angle-acute" %}。
3. 长按一个常用位置，或选择三个点 {% icon "mdi:dots-vertical" %} 菜单 > **Edit favorites**。
4. 添加、更改、重新排序或删除常用位置。
5. 完成后，选择 **Exit edit mode** {% icon "mdi:check" %}。

在三个点 {% icon "mdi:dots-vertical" %} 菜单中，您还可以执行以下操作：

- 要恢复为默认常用位置，请选择 **Reset favorites**。
- 要将相同的常用位置用于其他卷帘，请选择 **Copy favorites to...**。其他卷帘必须支持相同的位置控制。

## 仪表盘上的卷帘颜色

在磁贴和卡片功能上，未关闭的卷帘显示为蓝色。
如果您的主题设置了 `state-cover-active-color`，则会改用您主题的颜色。

## 倾斜位置

卷帘的倾斜位置范围从 0 到 100。在大多数卷帘上，叶片在 0 时关闭，在 100 时打开。有些卷帘的工作方式不同。例如，许多百叶窗的叶片在中间位置（50）时打开，在两端（0 和 100）时关闭。

提供该卷帘的集成会告诉 Home Assistant 叶片在何处打开、在何处关闭。有些集成则告诉 Home Assistant 叶片的角度，Home Assistant 随后根据角度计算出位置。Home Assistant 在以下地方使用这些位置：

- [切换卷帘倾斜](/home-assistant/actions/cover.toggle_cover_tilt/)在叶片处于关闭位置时将其打开。否则，将其关闭。
- [打开卷帘倾斜](/home-assistant/actions/cover.open_cover_tilt/)将叶片移动到打开的位置。
- 更多信息对话框按其角度绘制叶片。如果集成没有告诉 Home Assistant 角度，对话框会根据打开位置估算角度。当叶片打开时，您无法选择打开倾斜按钮。当叶片关闭时，您无法选择关闭倾斜按钮。
  - 如果卷帘可以打开和关闭叶片，但无法设置倾斜位置，对话框会在图形上显示一个手柄。要打开或关闭叶片，请将手柄拖过一半然后松开。或者选择图形的另一半。
  - 当卷帘正在移动叶片时，对话框会显示 **Requested open** 或 **Requested closed**。
- [卷帘倾斜位置](/home-assistant/dashboards/features/#cover-tilt-position)卡片功能显示叶片打开的位置。

如果集成既没有告诉 Home Assistant 位置也没有告诉角度，则叶片在 100 时打开，在 0 时关闭。

### 模板中的倾斜位置

可以设置倾斜位置的卷帘具有以下属性：

- `open_tilt_position`：叶片打开时的倾斜位置。
- `closed_tilt_positions`：叶片关闭时的倾斜位置。其值为 `[0]`、`[100]` 或 `[0, 100]`。
- `tilt_start_angle`：倾斜位置为 0 时叶片的角度，范围为 -90 到 90 度。在 0 度时，叶片透过的光线最多。在 -90 和 90 度时，叶片平放。
- `tilt_end_angle`：倾斜位置为 100 时叶片的角度，范围为 -90 到 90 度。

只有其集成知道叶片角度的卷帘才具有 `tilt_start_angle` 和 `tilt_end_angle`。

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}

## 卷帘自动化示例

您可以使用卷帘触发器和条件来调节照明、在某个东西仍然打开时提醒自己，以及运行取决于卷帘是打开还是关闭的例程。

{% include docs/paste_yaml_tip.md %}

### 自动化：日出后百叶窗打开时关闭办公室台灯

如果日光足以照亮房间，此自动化会在早晨百叶窗打开时关闭办公室台灯。

- **触发器**：百叶窗已打开
  - **目标**：办公室百叶窗
- **动作**：关闭灯
  - **目标**：办公室台灯

{% details "YAML example for turning off the office lamp" %}

{% example %}
automation: |
  alias: "Turn off the office lamp when the blind opens"
  triggers:
    - trigger: cover.blind_opened
      target:
        entity_id: cover.office_blind
  conditions:
    - condition: sun.is_up
  actions:
    - action: light.turn_off
      target:
        entity_id: light.office_lamp
{% endexample %}

{% enddetails %}

### 自动化：日落时关闭仍然打开的卧室百叶门

在日落时，此自动化会检查卧室百叶门是否仍然打开。如果是，Home Assistant 会在夜间将其关闭。

- **触发器**：日落
- **条件**：百叶门处于打开状态
  - **目标**：卧室百叶门
- **动作**：关闭卷帘

{% details "YAML example for closing the bedroom shutter at sunset" %}

{% example %}
automation: |
  alias: "Close the bedroom shutter at sunset"
  triggers:
    - trigger: sun.sunset
  conditions:
    - condition: cover.shutter_is_open
      target:
        entity_id: cover.bedroom_shutter
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.bedroom_shutter
{% endexample %}

{% enddetails %}

## 已知限制

[触发器列表](#list-of-triggers)和[条件列表](#list-of-conditions)中的触发器和条件仅适用于使用 `awning`、`blind`、`curtain`、`shade` 或 `shutter` 设备类型的 `cover` 实体。
