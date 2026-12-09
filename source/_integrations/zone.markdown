---
description: 关于如何在 Home Assistant 中设置地理位置区域的说明。
ha_release: 0.69
ha_domain: zone
related:
  - docs: /integrations/device_tracker/
    title: 设备追踪器
  - docs: /integrations/person/
    title: 人员
  - docs: /docs/configuration/basic/
    title: 编辑基本设置
  - docs: /docs/organizing/areas/
    title: 区域
  - docs: /getting-started/onboarding/
    title: 入门引导
  - docs: /getting-started/presence-detection/
    title: 在场检测
---

地理位置区域（zone）允许您在地图上指定某些区域。它们支持[区域在场检测](/home-assistant/getting-started/presence-detection/)。这些信息可用于自动化中。例如，在您离开家后启动吸尘器，或在您离开办公室时启动家中的供暖。

为您想要实现自动化的每个地点创建一个地理位置区域，例如工作地点、学校和家。可以使用不同的技术来检测这些区域中的在场情况。一种常见的方法是使用手机进行基于应用的检测。地理位置区域自动化可与[人员（person）](/home-assistant/integrations/person/)和[设备追踪器（device tracker）](/home-assistant/integrations/device_tracker/)实体配合使用。

<p class='img'>
    <img src="/home-assistant/images/integrations/zone/zones-page.png" alt="Home Assistant 中地理位置区域页面的截图。地图上显示了家和超市区域及其圆形范围，列表中显示了家、健身房、学校、超市和工作地点区域。"/>
    地理位置区域页面，地图上的区域与区域列表并排显示。
</p>

## 关于家庭地理位置区域

在[入门引导过程](/home-assistant/getting-started/onboarding/)中，Home Assistant 会询问您的家庭位置。您可以手动输入，也可以让 Home Assistant 自动检测。该位置被用于创建半径为 100&nbsp;米（m）的家庭地理位置区域。家庭地理位置区域是一个特殊的、预定义的区域，具有一些使其区别于其他区域的特性。

- 此区域的名称由您的 Home Assistant 安装名称定义（默认为“Home”）。
- 家庭地理位置区域无法删除，并在区域配置页面上以家的图标标识。
- 基于位置的集成会使用家庭地理位置区域的位置。例如，[Sun 集成](/home-assistant/integrations/sun/)使用它来计算太阳相对于您家的位置。
- 在入门引导期间，Home Assistant 使用该位置来定义单位系统和时区等设置。如果您之后更改位置，单位系统和时区将不再自动更改。
- 位于家庭地理位置区域内的人员和设备会显示在[地图仪表盘](/home-assistant/dashboards/dashboards/#map-dashboard)的家庭地理位置区域上。当多个人在家时，他们会在家的图标上方共享一个气泡。

## 添加新区域或编辑区域

{% note %}
如果您已按照[在 YAML 中编辑区域](/home-assistant/integrations/zone/#editing-zones-in-yaml)和[在 YAML 中编辑常规设置](/home-assistant/integrations/homeassistant/#editing-the-general-settings-in-yaml)中的说明，在 YAML 中配置了区域或某些常规设置，则无法使用用户界面编辑它们。
{% endnote %}

1. 前往 {% my zones title="**设置** > **区域、标签与地理位置区域**" %}，并选择**地理位置区域**标签页。
   - 列表中的每个区域都有一个彩色图标，与其在地图上的颜色相匹配。
   - 在宽屏幕上，您的区域也会显示在列表旁边的地图上。选择列表中的一个区域，地图会缩放到该区域。将鼠标指向地图上的某个区域可查看其名称。
2. 要编辑现有区域，请选择编辑 {% icon "mdi:edit" %} 按钮。要添加新区域，请选择**创建区域**。
   - 在宽屏幕上，新区域从地图中心开始。在选择**创建区域**之前，请先将地图移动到正确的位置。
   - 要在某人当前所在的位置添加区域，请打开该[人员](/home-assistant/integrations/person/)的 {% term "more info dialog" %}，并选择**从当前位置创建区域**。
3. 为您的区域命名，例如 `Nina's office` 或 `school`。
   - 家庭地理位置区域始终使用您的 Home Assistant 安装名称。要更改家的名称，请前往 {% my general title="**设置** > **系统** > **常规**" %}。
4. 从 [Material Design Icons](https://pictogrammers.com/library/mdi/) 中选择任意图标，并在名称前加上 `mdi:` 前缀。
   - 例如，`mdi:school`、`mdi:briefcase`、`mdi:home`、`mdi:cart` 或 `mdi:castle`。
   - 家庭地理位置区域的图标无法更改。
5. 要更改位置，请执行以下操作之一：
   - 搜索地址或地点：在**搜索地址**中输入，然后按 <kbd>Enter</kbd> 或选择**搜索** {% icon "mdi:map-search-outline" %}。从搜索结果中选择该地点。地图上的标记会移动到该地点，**纬度**和**经度**会随之更新。半径不会改变。
   - 在**纬度**和**经度**中输入 GPS 坐标。
   - 拖动地图上的图标。

   搜索请求会直接发送到 [OpenStreetMap](https://www.openstreetmap.org/)，后者可能会收到您的 IP 地址。详情请参阅 [OpenStreetMap 隐私政策](https://osmfoundation.org/wiki/Privacy_Policy)。Home Assistant 不会存储地址，只存储坐标。

   要更改区域半径，请拖动区域圆形边缘上的手柄，或以米为单位编辑**半径**。

    ![添加或编辑区域的用户界面截图](/home-assistant/images/integrations/zone/zone_edit_ui.png)

6. 如果您想在前端隐藏该区域，并且不将该区域用于设备追踪器状态，请启用**被动模式（Passive）**。您仍然可以在自动化中使用它。
   - 对于家庭地理位置区域，**被动模式**不可用。
7. 要保存更改，如果您正在编辑区域，请选择**保存**；如果您正在添加新区域，请选择**创建**。

在宽屏幕上，您还可以直接在列表旁边的地图上移动和调整区域大小，而无需打开某个区域。拖动区域即可移动它，或拖动其圆形边缘上的手柄来更改半径。更改会立即保存。被动区域也会显示在此地图上，但当您打开页面时，地图会自动适配到您的其他区域。

## 在 YAML 中编辑区域

也可以通过 {% term "`configuration.yaml`" %} 配置区域。如果您在 YAML 中定义这些设置，则无法在用户界面中编辑它们。它们将显示为灰色。

```yaml
# Example configuration.yaml entry
zone:
  - name: School
    latitude: 32.8773367
    longitude: -117.2494053
    radius: 250
    icon: mdi:school

  - name: Work
    latitude: 32.8753367
    longitude: -117.2474053

  # This will override the default home zone
  - name: Home
    latitude: 32.8793367
    longitude: -117.2474053
    radius: 100
    icon: mdi:account-multiple
```

{% configuration %}
name:
  description: 区域的友好名称。
  required: true
  type: string
latitude:
  description: 区域中心点的纬度。
  required: true
  type: float
longitude:
  description: 区域中心点的经度。
  required: true
  type: float
radius:
  description: 区域的半径（米）。
  required: false
  type: integer
  default: 100
icon:
  description: 代替名称显示的图标。
  required: false
  type: string
passive:
  description: 仅将该区域用于自动化，在前端隐藏它，并且不将该区域用于设备追踪器状态。
  required: false
  type: boolean
  default: false
{% endconfiguration %}

要查找某个地点的纬度和经度：

- 在 Bing Maps 中，右键单击并复制坐标。
- 在 Google Maps 中，右键单击并选择**这是什么地方？**。

## Home Assistant 如何判断某人是否在某个区域内

Home Assistant 使用[人员（person）](/home-assistant/integrations/person/)或[设备追踪器（device tracker）](/home-assistant/integrations/device_tracker/)报告的位置及其 GPS 精度。GPS 精度会在该位置周围形成一个圆圈：设备位于该圆圈内的某个位置。

默认情况下，只要设备的 GPS 精度圆圈接触到某个区域，该设备就被视为在该区域内。因此，靠近某个区域但报告较差 GPS 精度的设备可能被视为在该区域内，即使它实际上并不在。

### 改进的区域在场检测

{% labs %}
需要**改进的区域在场检测** Labs 预览功能。请在 {% my labs title="**设置** > **系统** > **Labs**" %} 中启用它。
{% endlabs %}

启用**改进的区域在场检测**后，Home Assistant 使用更严格的方法：

- 只有当设备的整个 GPS 精度圆圈都位于某个区域内时，该设备才被视为在该区域内。
- 只有当设备的 GPS 精度圆圈不再接触某个区域时，该设备才被视为在该区域外。
- 当 GPS 精度圆圈仅部分与区域重叠时，设备将保持其之前的区域状态。

这减少了报告较差 GPS 精度的靠近区域的设备造成的误判到达。报告较差 GPS 精度的设备可能永远不会被视为在较小的区域内，因此请确保您的区域足够大。

请注意：

- 当您启用或禁用该功能时，区域状态会立即更新。这可能会运行由进入或离开区域触发的自动化。
- 某些设备会报告它们所在的区域。例如，[Home Assistant Companion 应用](https://companion.home-assistant.io/)就可以做到。对于这些设备，Home Assistant 使用设备报告的区域，此功能不适用。
- Home Assistant 仅在运行期间保留之前的区域状态。重启后，如果设备的第一个位置仅部分与某个区域重叠，则该设备被视为在该区域外。

## 状态

地理位置区域的状态是一个数字，表示当前位于该区域中的 {% my people title="人员" %} 数量。

区域中的人员数量对自动化很有帮助。例如，您可以判断是否有人在家、是否只有一个人在家，或者是否没有人在家。这同样适用于所有其他区域。

## 支持的功能

地理位置区域为自动化提供触发器、条件和动作。您可以使用它们在人员或被追踪的设备进入或离开某个区域时做出反应，或检查某个区域是否有人。

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}

## 地理位置区域自动化示例

这些示例展示了如何在自动化中使用区域触发器和条件。

{% include docs/paste_yaml_tip.md %}

### 自动化：Nina 到达工作地点时通知

当 Nina 进入工作区域时，此自动化会向您的手机发送通知。

- **触发器**：进入区域
  - **目标**：Nina（`person.nina`）
  - **区域**：Work（`zone.work`）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "工作地点到达通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when Nina arrives at work"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.nina
      options:
        zone: zone.work
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Nina arrived at work."
{% endexample %}

{% enddetails %}

### 自动化：家中无人时关闭办公室风扇

当家庭区域变为无人时，此自动化会检查 Nina 是否不在家庭区域，并关闭办公室风扇。

- **触发器**：区域占用清空
  - **区域**：Home（`zone.home`）
- **条件**：不在区域内
  - **目标**：Nina（`person.nina`）
  - **区域**：Home（`zone.home`）
- **动作**：关闭风扇
  - **目标**：Office fan（`fan.office`）

{% details "家中无人时关闭办公室风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the office fan when home is empty"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  conditions:
    - condition: zone.not_in_zone
      target:
        entity_id: person.nina
      options:
        zone: zone.home
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.office
{% endexample %}

{% enddetails %}
