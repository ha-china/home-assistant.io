---
description: 将 Keene Electronics IR over IP 模块（Kira）集成到 Home Assistant 的说明。
ha_release: 0.45
ha_domain: kira
---

**Kira** {% term integration %} 是将 Keene Electronics IR over IP [Kira](https://k2audio.co.uk/collections/ip-and-internet-control) 模块与 Home Assistant 集成的主要集成（integration）。

目前 Home Assistant 支持以下设备类型：

- 遥控器（在 Home Assistant 指示时发射红外代码）
- 传感器（在接收到特定红外信号时触发 Home Assistant 执行操作）

某些型号（原始 Kira 和 Kira128）可以配置为传感器或遥控器。设置为 Standalone 模式时，它们还可以同时充当两者。无线型号是硬件特定的，因此接收器只能作为传感器集成，发射器只能作为遥控器集成。

如果您使用两个或更多 Kira 设备在网络中进行点对点红外传输，它们可以继续执行此功能，同时充当 Home Assistant 的传感器或遥控器。

## 配置

```yaml
# Example configuration.yaml entry
kira:
```

Kira 模块没有内置的自动发现机制，因此需要配置为向 Home Assistant 发送数据包。具体过程因模块类型而异。每种模块的文档可以在[制造商网站](https://www.info.keene-electronics.co.uk)上找到。

### 配置选项

```yaml
# Example configuration.yaml entry
kira:
  sensors:
    - name: kira_sensor
      host: 0.0.0.0
      port: 65432
  remotes:
    - name: kira_remote
      host: 192.168.100.1
      port: 65432
```

{% configuration %}
sensors:
  description: 要注册的 Kira 传感器。
  required: false
  type: map
  keys:
    name:
      description: 此传感器的名称。
      required: false
      type: string
    host:
      description: 此传感器的绑定地址。
      required: false
      default: 0.0.0.0
      type: string
    port:
      description: 用于监听数据包的 UDP 端口。
      required: false
      default: 65432
      type: integer
remotes:
  description: 要注册的 Kira 遥控模块。
  required: false
  type: map
  keys:
    name:
      description: 此遥控器的名称。
      required: false
      type: string
    host:
      description: 要向其发送命令的 Kira 模块的 IP 地址。
      required: true
      type: string
    port:
      description: 用于发送数据包的 UDP 端口。
      required: false
      default: 65432
      type: integer
{% endconfiguration %}

如果未指定传感器或遥控器，将添加一个使用默认值的传感器。

### 实体

重启 Home Assistant 后，您应该会看到一个名为 `kira_remote` 的实体（entity）（或您自己命名的名称）。要检查，请前往 {% my tools_states title="**Settings** > **Tools** > **States**" %}，并在实体列表中开始输入“kira”。

<p class='img'>
  <img src='/home-assistant/images/integrations/kira/kira_states.png' />
</p>

### 红外代码

首次加载 Kira 集成时，将在 Home Assistant 配置目录中创建 `kira_codes.yaml`。

```yaml
# Example kira_codes.yaml entry
- name: LivingRoomTVOn
  code: "K 2322 228A 1126 023E 0227 023E 0207 023F 0658 025D 0207 023F 0227 0220 0227 023F 0222 023E 0222 0220 067D 023F 0658 0222 0227 025C 0640 023F 0658 025D 0640 023E 0658 025D 0640 023F 0222 025C 0207 0222 0678 023E 0207 023F 0227 023F 0222 025C 063B 025C 0640 023E 0660 023E 0658 025D 0207 0222 0678 023E 0660 0220 0678 023E 0202 025D 0207 023F 2000"
  type: kira
- name: HDMI_1
  code: "0000 006d 0026 0000 0155 00aa 0016 0015 0016 0015 0016 0040 0016 0015 0016 0015 0016 0014 0016 0015 0016 0015 0016 0040 0016 0040 0016 0015 0016 0040 0016 0040 0016 0040 0016 0040 0016 0040 0016 0015 0016 0040 0016 0040 0016 0040 0016 0014 0016 0015 0016 0040 0016 0040 0016 0040 0016 0015 0016 0014 0016 0014 0016 0040 0016 0040 0016 0014 0016 0015 0016 060b 0155 0055 0016 0e58 0155 0055 0016 00aa"
  device: LivingRoomTv
  type: pronto
- name: RGB
  code: "F709 DC24"
  device: LivingRoomTv
  type: nec
```

{% configuration %}
name:
  description: 此代码的名称。
  required: true
  type: string
code:
  description: 此代码的数据（见下文）。
  required: true
  type: string
device:
  description: 此代码关联的设备。
  required: false
  default: unknown
  type: string
type:
  description: 此代码的类型。如果省略此字段，将尽可能自动检测类型。
  required: false
  type: string
repeat:
  description: 此代码的重复次数（发送时）。
  required: false
  default: 1
  type: integer
{% endconfiguration %}

某些制造商（例如 Samsung）要求红外代码以快速连续的方式发送多次（通常为 3 次）。这并不适用于绝大多数设备，但在需要时会有所帮助。

现在您需要编辑 `kira_codes.yaml`，确保其中包含您希望 Kira 作为遥控器发射或作为传感器响应的代码。请注意，每次编辑并保存 `kira_codes.yaml` 文件后，都需要重启 Home Assistant 才能使更改生效，仅重新加载自动化（automation）是不够的。

### 遥控器示例

使用 Panasonic DVD 播放器的数字 1 按钮：

```yaml
# Example kira_codes.yaml entry
- name: PanaOne
code: "K 2432 0D31 06EB 0196 01F3 0194 0538 01B4 01D3 01B4 01D1 01B4 01D3 01B4 01D3 01B3 01D3 01B3 01D3 01B4 01D3 01B3 01D3 01B3 01D3 01B4 01D3 01B3 01D3 01B4 0518 01B4 01D3 01B3 01D3 01B4 01D1 01B7 01D1 01B7 01D1 01B4 01D3 01B4 0518 01B4 01D3 01B4 01D1 01B7 0518 01B4 01D3 01B3 01D3 01B4 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B4 01D3 01B4 0518 01B4 01D3 01B4 01D1 01B7 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B4 0518 01B7 2000"
device: DVD
type: kira
```

前往“配置”并选择“脚本”，然后点击添加新脚本。这是一个使用上述 Panasonic 代码的示例。

<p class='img'>
  <img src='/home-assistant/images/integrations/kira/kira_remote_script.png' />
</p>

当您填写与 YAML 条目匹配的数据后，保存脚本，并通过点击您所命名名称旁边的播放按钮进行测试。如果一切顺利，您的 Kira 模块现在应该会发射此红外代码并操作您的设备。

<p class='img'>
  <img src='/home-assistant/images/integrations/kira/kira_test_script.png' />
</p>

一旦您确认代码有效且流程正确，您可以通过多种方式使用此功能，例如基于传感器读数触发输出，或在 Home Assistant 前端中添加多个按钮作为虚拟遥控器。

### 传感器示例

使用 Panasonic DVD 播放器的数字 1 和 2 按钮：

```yaml
# Example kira_codes.yaml entry
- name: PanaOne
  code: "K 2432 0D31 06EB 0196 01F3 0194 0538 01B4 01D3 01B4 01D1 01B4 01D3 01B4 01D3 01B3 01D3 01B3 01D3 01B4 01D3 01B3 01D3 01B3 01D3 01B4 01D3 01B3 01D3 01B4 0518 01B4 01D3 01B3 01D3 01B4 01D1 01B7 01D1 01B7 01D1 01B4 01D3 01B4 0518 01B4 01D3 01B4 01D1 01B7 0518 01B4 01D3 01B3 01D3 01B4 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B4 01D3 01B4 0518 01B4 01D3 01B4 01D1 01B7 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B4 01D3 01B4 01D1 01B7 01D1 01B4 0518 01B7 2000"
  device: DVD
  type: kira

- name: PanaTwo
  code: "K 2432 0D30 06EE 0192 01F6 0192 053A 0192 01F3 0194 01F3 0194 01F3 0192 01F6 0192 01F3 0194 01F3 0192 01F6 0192 01F3 0194 01F3 0192 01F6 0192 01F3 0194 053A 0192 01F3 0194 01F3 0194 01F3 0194 01F3 0192 01F3 0194 01F3 0194 053A 0192 01F6 0192 01F3 0194 053A 0192 01F3 0194 01F3 0194 01F3 0194 01F3 0192 01F6 0192 01F3 0194 01F3 0192 01F3 0194 053A 0194 01F3 0194 01F3 0192 01F6 0192 053A 0192 01F3 0194 01F3 0194 01F3 0194 053A 0192 01F3 0194 01F3 0194 01F3 0194 01F3 0192 01F6 0192 01F3 0194 053A 0192 2000"
  device: DVD
  type: kira
```

访问 Kira 模块配置页面，并根据您的模块用途确保进行以下更改：

如果这是 Kira 模块的唯一用途，则将 TARGET IP 地址设置为您的 Home Assistant 安装的地址。如果存在“auto find”选项框，请取消勾选。点击保存并重启模块。

如果 Kira 模块将与另一个模块一起用于 IR over IP，则将 TARGET IP 地址保留（或设置）为另一个 Kira 模块的地址，在这种情况下，将 COMPUTER IP 地址设置为您的 Home Assistant 安装的 IP 地址。如果存在“send to alternative device”选项框，请勾选。点击保存并重启以使更改生效。

请注意，一旦更改了 COMPUTER IP，您将无法再使用 PC 上的 Kira 工具来捕获红外代码。

接下来，在 Home Assistant 中前往 {% my tools_states title="**Settings** > **Tools** > **States**" %}，并向下滚动列表，直到看到 `sensor.kira_(whatever you called it)`。将遥控器对准 Kira 设备，并按下您存储了代码的按钮。如果一切正常，您应该会看到状态（state）更改为您为该代码指定的名称。

<p class='img'>
  <img src='/home-assistant/images/integrations/kira/kira_sensor_states.png' />
</p>

使用这些红外代码切换 Sonoff 插座的自动化示例。

```yaml
# Example kira_sensor
- alias: "Panasonic on"
  description: "Turn on sonoff s20 relay"
  triggers:
    - trigger: state
      entity_id: sensor.kira_wireless
      to: "PanaOne"
  actions:
    - device_id: 3628b4f34df943b3b721ead954cf3ca7
      domain: switch
      entity_id: switch.plug2_relay
      type: turn_on

- alias: "Panaxonic off"
  description: "Turn off sonoff s20 relay"
  triggers:
    - trigger: state
      entity_id: sensor.kira_wireless
      to: "PanaTwo"
  actions:
    - device_id: 3628b4f34df943b3b721ead954cf3ca7
      domain: switch
      entity_id: switch.plug2_relay
      type: turn_off
```

### 代码类型

在 `kira_codes.yaml` 中创建条目时，可以使用几种不同类型的代码。

- **kira**：这是 Kira 模块使用的原生线路协议。可以使用制造商网站上提供的免费 Kira 工具捕获这些代码。
- **pronto**：支持 Pronto 代码。
- **nec**：如果设备使用 NEC 红外代码且制造商已发布这些代码，则可以在此处使用。

**注意**：NEC 代码本身包含足够的信息来识别红外序列，但不足以重建它。此类代码仅用于接收（可由传感器使用，但不能由遥控器使用）。
