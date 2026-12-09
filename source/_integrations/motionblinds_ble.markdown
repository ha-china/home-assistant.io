---
description: 有关如何将 Motionblinds 蓝牙电机集成到 Home Assistant 的说明。
ha_release: 2024.4
ha_domain: motionblinds_ble
---

此{% term integration %}为 [Motionblinds](https://motionblinds.com/) 蓝牙电机提供支持。想为您现有的窗帘加装电机？可以使用 Motionblinds 电机 CMD-03 来实现。配备 Motionblinds 的定制窗帘可通过全球经销商网络购买。
请注意，此集成不适用于 Eve Motionblinds 电机。Eve Motionblinds 可以通过 [HomeKit Device](/home-assistant/integrations/homekit_controller/) 集成或 [Matter](/home-assistant/integrations/matter/) 集成添加到 Home Assistant。

{% include integrations/config_flow.md %}

## 设置

在设置 Motionblinds 蓝牙电机时，系统会询问您拥有哪种类型的窗帘。共有 8 种不同的窗帘类型：

- **卷帘（Roller blind）**：可以改变位置和速度。
- **蜂巢帘（Honeycomb blind）**：可以改变位置和速度。
- **罗马帘（Roman blind）**：可以改变位置和速度。
- **百叶帘（Venetian blind）**：可以改变位置、叶片角度和速度。
- **百叶帘（仅调角度）**：可以改变叶片角度和速度。
- **双层卷帘（Double Roller blind）**：可以改变位置、叶片角度和速度。
- **开合帘（Curtain blind）**：可以改变位置。如果丢失了端点位置，可能需要校准，可以通过使用打开/关闭窗帘按钮或设置窗帘位置的滑块来完成。这将触发一次校准，窗帘会先找到端点位置，然后运行到所下达指令指定的位置。
- **垂直帘（Vertical blind）**：可以改变位置和叶片角度。如果丢失了端点位置，可能需要校准，必须使用 Motionblinds 蓝牙应用来完成。

## 实体

Motionblinds 蓝牙设备提供以下实体：

- [Cover](/home-assistant/integrations/cover/) 实体：根据设置时选择的窗帘类型，此实体包含一个滑块，可用于改变位置和叶片角度，以及用于打开窗帘、关闭窗帘、调开叶片、调闭叶片和停止的按钮。
- [Button](/home-assistant/integrations/button/) 实体：
  -  连接按钮：允许您连接到窗帘。
  -  断开连接按钮：允许您断开与窗帘的连接。
  -  收藏按钮：允许您将窗帘移动到收藏位置。
- [Select](/home-assistant/integrations/select/) 实体：
  -  速度选择：允许您将电机速度更改为低、中或高。除开合帘和垂直帘外，所有窗帘均可用。
- [Sensor](/home-assistant/integrations/sensor/) 实体：
  -  电池传感器：显示电池电量百分比。图标还会反映电机当前是否正在充电，以及电机是否为有线供电（因此没有电池）。
  -  校准传感器：显示窗帘是否仍处于已校准状态。当电机在断电状态下被移动到其他位置时，可能会进入未校准状态。此传感器适用于开合帘和垂直帘，因为它们可以在断电状态下被移动。
  -  连接传感器：显示窗帘是已连接、已断开、正在连接还是正在断开连接。
  -  信号强度传感器：以 dBm 显示信号强度。

## 动作

由于 Motionblinds 蓝牙电机需要蓝牙连接才能控制，Home Assistant 默认不会自动获取电机的状态更新。因此，您可以对属于 Motionblinds 蓝牙设备的任何实体使用 [homeassistant.update_entity](/home-assistant/actions/homeassistant.update_entity/) 动作，它将连接到您的 Motionblinds 蓝牙电机并更新属于该设备的所有实体的状态。但请注意，这样做可能会影响电池续航时间。

这也可以通过 YAML 自动化来实现。例如，以下自动化每 24 小时连接一次您的 Motionblinds，以更新其在 Home Assistant 中的状态：

```yaml
alias: "Motionblinds Bluetooth polling automation"
triggers:
  - trigger: time_pattern
    hours: "/24"
actions:
  - action: homeassistant.update_entity
    target:
      entity_id: cover.motion_shade
```
