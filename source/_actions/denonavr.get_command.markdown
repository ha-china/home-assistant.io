---
title: 获取命令
action: denonavr.get_command
domain: denonavr
description: "通过网络向 Denon AVR 接收机发送通用 HTTP 命令。"
related_actions:
  - denonavr.set_dynamic_eq
  - denonavr.update_audyssey
---

使用此动作向您的 Denon AVR 接收机发送通用 HTTP 命令。Denon AVR 接收机支持简单的基于文本的网络接口，因此您可以访问那些在 Home Assistant 中没有专属控制项的功能。您也可以通过同一接口发送红外（IR）遥控码。

各款 Denon AVR 接收机支持的网络命令列表可[在此处找到](https://www.heimkinoraum.de/upload/files/product/IP_Protocol_AVR-Xx100.pdf)。红外码列表可[在此处找到](https://assets.denon.com/DocumentMaster/UK/AVR3313_IR_CODE_V01.pdf)。

{% include actions/ui_header.md %}

要从自动化或脚本中发送命令：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的设备。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要向其发送命令的 Denon AVR 媒体播放器。
6. 在该目标显示的动作中，在 **Denon AVR Network Receivers** 下，选择 **Get command**。
7. 填写您想要使用的选项。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Command:
  description: 要发送的命令端点，包括所有相关参数。例如，`/goform/formiPhoneAppDirect.xml?VSMONI2`。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `denonavr.get_command`。一个基本示例如下：

{% example %}
action: |
  action: denonavr.get_command
  target:
    entity_id: media_player.marantz
  data:
    command: "/goform/formiPhoneAppDirect.xml?VSMONI2"
{% endexample %}

这会将 HDMI 输出切换到输出 2（如果您的接收机支持）。若要发送红外码，请使用类似 `/goform/formiPhoneAppDirect.xml?RCKSK0410370` 的命令，它会切换静音状态。

### YAML 中的选项

{% options_yaml %}
command:
  description: 要发送的命令端点，包括所有相关参数。
  required: true
  type: string
{% endoptions_yaml %}

## 须知

- 将具体命令附加到路径 `/goform/formiPhoneAppDirect.xml?` 之后。例如，`/goform/formiPhoneAppDirect.xml?VSMONI2`。
- Denon AVR 接收机也支持标准的媒体播放器控制，例如 `turn_on` 和 `volume_up`。调用 [`media_player.turn_on`](/home-assistant/integrations/media_player/) 动作等同于使用命令 `/goform/formiPhoneAppDirect.xml?PWON` 调用 **Denon AVR Network Receivers: Get command**。

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
