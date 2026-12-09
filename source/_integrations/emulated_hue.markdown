---
description: 在 Home Assistant 中模拟 Hue Bridge 的说明。
ha_release: 0.27
ha_domain: emulated_hue
related:
  - docs: /docs/configuration/
    title: 配置文件
---

{% warning %}

请注意，对于 **Google Home** 的新用户，`emulated_hue` 已无法使用。如果您之前没有设置并使其正常工作，请使用 [Google Home](/home-assistant/integrations/google_assistant/) 集成或 [Home Assistant Link](/home-assistant/integrations/cloud/) 集成。

{% endwarning %}

**Emulated Hue** {% term integration %} 提供一个虚拟的 [Philips Hue](https://www.philips-hue.com) 桥接器，完全由软件实现，允许支持 Hue API 的服务与 Home Assistant 实体（entity）交互。此功能的主要用途是让 Home Assistant 无需配置更改之外的成本即可与 Amazon Echo 或 Google Home 配合使用。
虚拟桥接器可以打开/关闭实体，或调节可调光灯的亮度。媒体播放器的音量可以作为亮度来控制。

{% important %}
Philips Hue 灯具需要物理 Hue Bridge 才能工作——此虚拟桥接器无法替代物理桥接器。它只是让 Home Assistant 能够将非 Philips Hue 设备以 Philips Hue 设备的形式呈现给 Amazon Echo，Amazon Echo 可通过内置支持对其进行控制。
{% endimportant %}

{% tip %}
建议为运行 Home Assistant 的计算机分配静态 IP 地址。这是因为 Amazon Echo 通过 IP 地址发现设备，如果 IP 发生变化，Echo 将无法控制它。最简单的方法是在路由器中设置，详情请参阅路由器手册。
{% endtip %}

{% note %}

Google Home 和 Alexa 都使用最初设置时的设备与 `emulated_hue` 通信。换句话说：如果您移除/更换此设备，也会破坏 `emulated_hue`。要恢复 `emulated_hue` 功能，请备份 `config/.storage/emulated_hue.ids` 文件，删除原文件并重启您的 Home Assistant 实例。

如果您添加或升级到较新的 Alexa 设备后找不到设备，必须将 listen_port 改为 80。如果 Alexa 回复 "value is out of range for device..."，表示开关在发现过程中被自动添加为灯。请在 Alexa 应用中移除每个设备。在 Home Assistant 中打开所有开关。在 Alexa 应用中进入"添加新设备"，选择"开关"，然后选择"其他"以正确添加它们。

{% endnote %}

{% note %}

[Sleep Cycle](https://www.sleepcycle.com) 和 [Sleep as Android](https://sleep.urbandroid.org)：智能闹钟应用可以使用 emulated_hue 来打开和关闭实体。Sleep Cycle 仅在 iOS 应用中实现了此功能，参见 [Sleep Cycle support](https://support.sleepcycle.com/hc/articles/207670385-Does-Sleep-Cycle-integrates-with-Phillips-Hue- )。该应用需要与 Google Home 相同的配置，如果配置中将类型定义为 Alexa 则无法工作。

{% endnote %}

{% note %}
  
Logitech Harmony 遥控器无法通过 Android 和 iOS 移动应用连接到此模拟器，因为它们需要按下集线器上的物理按钮。必须使用 [MyHarmony 桌面软件](https://support.myharmony.com/download) 并使用原装线缆进行连接，然后"扫描设备"。
  
{% endnote %}

### 配置

要启用模拟的 Hue 桥接器，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下配置之一。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Google Home example configuration.yaml entry
emulated_hue:
  listen_port: 80
  # Google Home does not work on different ports.
```

```yaml
# Amazon Echo example configuration.yaml entry
emulated_hue:
  listen_port: 80
  # Amazon Echo/Alexa stopped working on different ports. Search for "Philips Hue Bridge V1 (round)" in the Alexa App to discover devices.
```

{% configuration %}
type:
  description: 我们要模拟的助手类型。可以是 `alexa` 或 `google_home`。**此配置选项已弃用，将在未来版本中移除。不再需要定义 type。**
  required: false
  type: string
  default: google_home
host_ip:
  description: 您的 Home Assistant 安装所运行的 IP 地址。如果不指定此选项，集成将尝试自行确定 IP 地址。
  required: false
  type: string
listen_port:
  description: "Hue 桥接器 API Web 服务器将运行的端口。可以是系统上任何空闲端口。但是，所有新的 Alexa 设备都要求 listen_port: 80。如果 Home Assistant 以非 root 用户运行且此值设置为低于 `1024`，请参阅下方的 `setcap` 说明。"
  required: false
  type: integer
  default: 8300
advertise_ip:
  description: 如果您需要覆盖用于 UPnP 发现的 IP 地址。（例如，在 Docker 中使用网络隔离时）
  required: false
  type: string
advertise_port:
  description: 如果您需要专门覆盖通告的 UPnP 端口。
  required: false
  type: integer
upnp_bind_multicast:
  description: 是否将 UPnP (SSDP) 监听器绑定到多播地址 (239.255.255.250)，还是绑定到上面指定的（单播）host_ip 地址（或自动确定的地址）。在特殊情况下，例如在 FreeBSD 或 FreeNAS jail 中运行时，您可能需要禁用此选项。
  required: false
  type: boolean
  default: true
off_maps_to_on_domains:
  description: 将"关闭"命令映射为"打开"命令的域。例如，如果列表中包含 `script`，当您让 Alexa"关闭*给植物浇水*脚本"时，该命令将被处理为打开该脚本。
  required: false
  type: list
  default: [script, scene]
expose_by_default:
  description: "是否默认通过桥接器暴露实体，而不是显式指定（参见下方的 'emulated_hue' 自定义）。警告：如果您有大量设备（所有暴露的域中总共超过 49 个），使用此选项需谨慎。暴露的设备数量超过 Alexa 支持的数量可能导致它看不到任何设备。如果您无法让任何设备显示出来，请尝试禁用此选项，并一次只显式暴露少量设备，看看是否能解决问题。"
  required: false
  type: boolean
  default: true
exposed_domains:
  description: 当 `expose_by_default` 设置为 true 时默认暴露的域。
  required: false
  type: list
  default: [switch, light, group, input_boolean, media_player, fan, humidifier]
entities:
  description: 实体的自定义设置。
  required: false
  type: list
{% endconfiguration %}

完整的配置示例如下所示。配置条目将添加到 {% term "`configuration.yaml`" %} 文件中。

```yaml
# Example configuration.yaml entry
emulated_hue:
  host_ip: 192.168.1.186
  listen_port: 8300
  advertise_ip: 10.0.0.10
  advertise_port: 8080
  off_maps_to_on_domains:
    - script
    - scene
  expose_by_default: true
  exposed_domains:
    - light
  entities:
    light.bedroom_light:
      name: "Bedside Lamp"
    light.ceiling_lights:
      hidden: true
```

以下是可在 `entities` 部分应用的属性：

- **name**（*可选*）：模拟 Hue 将使用的名称。默认为实体的友好名称。
- **hidden**（*可选*）：模拟 Hue 桥接器是否应暴露该实体。添加 `hidden: false` 会将该实体暴露给 Alexa。此属性的默认值由 `expose_by_default` 选项控制。

{% note %}

这些属性以前位于 `homeassistant` 的 `customize` 部分下，但现在已移至 `entities`。`homeassistant.customize` 下的 Emulated Hue 配置将在不久的将来被弃用。

{% endnote %}

### 故障排除

您可以通过在本地浏览器中访问以下 URL 来验证 `emulated_hue` 集成是否已加载并正在响应：

- `http://<HA IP Address>:80/description.xml` - 此 URL 应返回一个 XML 格式的描述符文件。
- `http://<HA IP Address>:80/api/v2/lights` - 这将返回 `emulated_hue` 暴露给 Alexa 的设备、灯、场景、分组等列表。
  
您可以使用 "curl" 命令打开或关闭灯：
- `curl -X PUT -d '{"on":true}' http://<HA IP Address>/api/v2/lights/219/state` - 此命令打开灯 219。

请验证上述 URL 使用的是端口 80，而不是端口 8300（例如 `http://<HA IP Address>:80/description.xml`）。Google Home 和 Amazon Alexa/Echo（自 2019-08 固件起）都要求使用端口 80。

### 平台特定说明

#### Home Assistant Core

以非 root 用户运行 Home Assistant 并使用端口 80 需要一个额外的步骤。

##### Linux

在 Linux 系统（Ubuntu、Debian 等）上，执行以下命令以允许 `emulated_hue` 以非 root 用户使用端口 80：

```bash
sudo setcap 'cap_net_bind_service=+ep' /srv/homeassistant/homeassistant_venv/bin/python3
```

根据您的安装方式，路径可能有所不同。例如，如果您按照 [Virtualenv 说明](/home-assistant/installation/linux/) 操作，您的路径将是 `/srv/homeassistant/bin/python3`。

### 许可证

此代码的很大一部分基于 Bruce Locke 在其 [ha-local-echo](https://github.com/blocke/ha-local-echo) 项目中所做的工作，该项目最初以 MIT 许可证发布。许可证位于[此处](https://github.com/blocke/ha-local-echo/blob/b9bf5dcaae6d8e305e2283179ffba64bde9ed29e/LICENSE)。
