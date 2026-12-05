---
description: 将 Onkyo 和部分 Pioneer 功放集成到 Home Assistant 的说明。
ha_domain: onkyo
ha_release: 0.17
---

**Onkyo** {% term integration %} 集成允许您使用 Home Assistant 控制 [Onkyo](https://www.onkyo.com) 和 [Integra](http://www.integrahometheater.com)（2011 年及以后）以及 [Pioneer](https://www.pioneerelectronics.com)（2016 年及以后）的功放。
请注意，您需要启用“Network Standby”（网络待机），此集成才能与您的硬件配合使用。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 设备的主机名或 IP 地址，例如：`192.168.1.2`。
Volume Resolution:
  description: 功放从最低音量到最高音量所需的步数。可选值为 50、80、100、200。对于较旧的 Onkyo 功放，通常为 80；较新的 Onkyo 功放使用 200。
Input sources:
  description: 功放支持的输入源列表。
Listening modes:
  description: 功放支持的聆听模式列表。
{% endconfiguration_basic %}

上述设置也可以在之后进行调整。要更改 **Host** 或 **Volume Resolution**，请在该集成条目上选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reconfigure**（重新配置）。

{% include integrations/option_flow.md %}

{% configuration_basic %}
Max Volume:
  description: 以百分比表示的最大音量限制。功放的最大音量通常过大。设置此项后，Home Assistant 的 100% 音量将对应功放上的此设置值，也就是说，如果您将其设置为 50%，当您在 Home Assistant 中将音量设置为 100% 时，功放将被设置为其最大音量的 50%。
Input sources:
  description: 输入源与其名称的映射。
Listening modes:
  description: 聆听模式与其名称的映射。
{% endconfiguration_basic %}

## 支持的功能

### 区域（Zone）

如果您的功放具有第二个或第三个区域（zone），它们将作为额外的媒体播放器显示，其功能与主区域类似。

### 声道静音开关

如果您的功放支持声道静音，该集成会为每个扬声器声道创建一个开关。打开开关会使该声道静音，关闭开关则取消静音。这使您可以独立于主音量单独静音各个声道。

{% include integrations/actions.md %}

## 示例

### 播放电台预设

您可以在脚本中使用 `media_player.play_media` 动作，通过预设编号播放电台。这不适用于 NET 电台。

```yaml
# Example play_media script
script:
  radio1:
    alias: "Radio 1"
    sequence:
      - action: media_player.turn_on
        target:
          entity_id: media_player.onkyo
      - action: media_player.play_media
        target:
          entity_id: media_player.onkyo
        data:
          media_content_type: "radio"
          media_content_id: "1"
```

## 支持的设备

从 2011 年的型号开始支持 Onkyo 和 Integra 的网络功放。从 2016 年的型号开始支持 Pioneer 的网络功放。

## 故障排除

{% details "The receiver disconnects repeatedly" %}

### 症状：功放反复与 Home Assistant 断开连接

日志中可能会显示来自 `aioonkyo.receiver` 的 `Disconnect detected` 和 `IncompleteReadError`。

#### 描述

某些功放（包括 TX-RZ30）每个主机只允许一个 eISCP 连接。
当 Home Assistant 主机上的另一个程序打开与功放的连接时，功放可能会关闭该集成已有的连接。
网络中其他计算机上的程序不受影响，可以同时保持连接。

#### 解决方法

1. 检查 Home Assistant 主机上是否有其他程序通过 TCP 端口 `60128` 连接到功放。这些可能包括自定义集成、`shell_command` 或 `command_line` 脚本，以及使用主机网络的应用或容器。
2. 停止或禁用这些额外的连接，并使用 Onkyo 集成来控制功放。
3. 检查功放是否保持连接，断开连接的警告是否停止。如果问题仍然存在，请检查功放的网络连接并重新上电。

{% enddetails %}

### 未创建实体

重新启动您的功放（重新上电）。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}
