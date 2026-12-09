---
description: 关于如何在 Home Assistant 中设置 Vera Z-Wave 网关并配置设备的说明。
ha_release: pre 0.7
ha_domain: vera
---

[Vera](https://getvera.com/) 网关是一款主要用于连接 Z-Wave 设备的控制器。

受支持的 Vera 网关（Edge、Plus 和 Secure）已不再销售，厂商也不再积极更新其固件。新的 Z-Wave 设备无法直接获得支持，因此不容易添加到该平台。

较新的 Ezlo 网关使用不同的固件，不受此{% term integration %}支持。

对于新的 Z-Wave 用户或希望支持新 Z-Wave 设备的用户，[Z-Wave JS](/home-assistant/integrations/zwave_js/) 是更好的选择。

Home Assistant 目前支持以下设备类型：

- 二进制传感器
- 卷帘
- 灯
- 锁
- 场景
- 传感器
- 开关
- 温控

当 HA 连接到您的 Vera 控制器时，它们会被自动添加。

{% include integrations/config_flow.md %}

{% important %}
请确保在**控制器 URL** 中包含协议和端口。例如 `http://192.168.1.1:3480`。
{% endimportant %}

{% tip %}
建议为您的 Vera 控制器分配一个静态 IP 地址。这样可以确保其 IP 地址不会变化，因此即使它重启后使用了不同的 IP 地址，您也无需更改 `vera_controller_url`。有关如何设置的详细信息，请参阅路由器的说明书。如果您需要 Vera 的 MAC 地址，请查看设备底部的标签。
{% endtip %}

## 选项

配置 Vera{% term integration %}后，您可以在该{% term integration %}中点击齿轮图标来设置其他选项。

- Vera 开关设备 - 默认情况下，您的开关会作为开关（switch）添加到 Home Assistant 中；但如果其中一些是灯具开关，您可以通过提供灯的 id 列表来告知 Home Assistant。
- 要排除的 Vera 设备 id - Vera 会将详细的 Z-Wave 设备导入 Home Assistant。这可能包括系统设备和其他您不使用的设备；您可以通过提供设备 id 列表来告知 Home Assistant 不要加载这些设备。

您可以在 Vera UI 中查看设备的高级属性来找到 Vera 设备 id，也可以通过查看导入到 Home Assistant 中的每个设备的 `Vera Device Id` 属性来找到（位于**设置** > **工具**）。

### 在自动化中使用 Z-Wave 设备

如果您想在 Home Assistant 自动化中使用 Vera 控制器上的 Z-Wave 设备，您需要{% term entity %} id。在 Home Assistant UI 中，您可以在{% my tools_states title="**Settings** > **Tools** > **States**" %}下找到所有实体的列表。查找属性中包含 'Vera Device Id' 的实体，您就能在左侧找到{% term entity %} id。

### 传感器

`vera` 平台允许您在 Home Assistant 中从 [Vera](https://getvera.com/) 传感器获取数据。

某些 Vera 传感器（例如_移动_和_水浸_传感器）是_可布防的_，这意味着当它们处于_布防_状态并改变状态时，Vera 会发送警报（电子邮件或短信）。

无论_布防_状态如何，Home Assistant 都会显示这些传感器的状态。

为了让您能够更改_布防状态_，Home Assistant 会为每个_可布防_传感器同时创建一个开关和一个传感器。
