---
description: 关于如何将任意 Home Assistant 开关转换为其他设备类型的说明。
ha_release: 2022.4
ha_domain: switch_as_x
---

**更改开关的设备类型**辅助元素（helper）{% term integration %} 可让你将任意 Home Assistant 开关转换为 Home Assistant 的灯、卷帘、风扇、锁、警报器或阀门。

在 Home Assistant 的世界里，墙壁插座就是一个开关。虽然这对于墙壁插座本身来说是正确的，但这些插座通常用于灯具或风扇等设备。通用继电器也类似，它们有时用于锁或车库门等用途。

使用**更改开关的设备类型**辅助元素集成，你可以将这些开关转换为最符合你使用场景的实体类型。

{% include integrations/config_flow.md name="Switch as X" %}

{% configuration_basic %}
Switch entity:
  description: 你想要转换为其他类型的开关实体。
Type:
  description: 你希望开关转换成的实体类型。
{% endconfiguration_basic %}

## 从现有实体进行**更改开关的设备类型**

在兼容的情况下，**更改开关的设备类型**会显示在实体属性中。实体列表可以在 **{% my entities title="Settings > Devices & services > Entities" %}** 中找到。

![实体属性示例](/home-assistant/images/integrations/switch_as_x/Entities_Properties.png)

## 新实体的名称

新实体属于与开关相同的{% term device %}，并且它与开关同名。如果你重命名了开关，新实体也会使用你设置的名称。

与设备的其他实体一样，新实体显示时会在自身名称前面加上设备名称。如果实体名称重复了设备名称，你就会看到它出现两次。例如，如果设备名为 _Plug lamp XYZ_，而 you 将新实体命名为 _Lamp XYZ_，它将显示为 _Plug lamp XYZ Lamp XYZ_。

为避免这种情况，请选择以下选项之一：

- 将设备重命名为开关所控制的设备，例如 _Lamp XYZ_，并为实体取一个只补充缺失部分的名称，或者不命名。
- 保留设备名称，并为实体取一个简短的名称来描述所连接的设备，例如 _Lamp_。这样它将显示为 _Plug lamp XYZ Lamp_。

有关名称构建方式的更多信息，请参阅[实体和卡片命名](/home-assistant/dashboards/naming/#default-name)。
