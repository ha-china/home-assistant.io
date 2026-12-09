---
description: Sky Remote 集成允许您通过 Home Assistant 控制 Sky 机顶盒。
ha_release: 2024.12
ha_domain: sky_remote
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Sky Remote Control** {% term integration %} 集成让您可以使用 Home Assistant 控制 [Sky](https://www.sky.com/) 机顶盒。

## 支持的型号

此集成用于控制带有 LAN 端口的 Sky+ HD 和 Sky Q 卫星接收机顶盒。它无法控制 Sky stream pucks。

{% include integrations/config_flow.md %}

{% configuration_basic %}
host:
  description: "您的 Sky 设备的主机名或 IP 地址（例如 192.168.1.250）。通常可以在 Sky 机顶盒的网络设置或路由器的 DHCP 客户端列表中找到。"
  required: true
  type: string
{% endconfiguration_basic %}

## 遥控器

Sky Remote 平台会为该设备创建一个 [Remote](/home-assistant/integrations/remote/) 实体（entity）。此实体允许您通过 [**发送遥控命令**](/home-assistant/actions/remote.send_command/) 动作（action）发送命令。它还支持 [**通过遥控器打开**](/home-assistant/actions/remote.turn_on/) 和 [**通过遥控器关闭**](/home-assistant/actions/remote.turn_off/) 动作。

### 在自动化中发送遥控命令

要从自动化（automation）或脚本（script）发送遥控命令：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的设备。在 **按目标** 下，选择您的 Sky 遥控实体。
6. 在该目标显示的动作中，选择 **发送遥控命令**。
7. 输入要发送的 **命令**。
8. 选择 **保存**。

支持的命令包括：

- 电源和导航：`power`、`up`、`down`、`left`、`right`、`select`、`backup`
- 菜单访问：`sky`、`tvguide`、`boxoffice`、`services`、`interactive`
- 频道控制：`channelup`、`channeldown`
- 信息和帮助：`i`、`text`、`help`
- 彩色按钮：`red`、`green`、`yellow`、`blue`
- 数字：`0`、`1`、`2`、`3`、`4`、`5`、`6`、`7`、`8`、`9`
- 播放控制：`play`、`pause`、`stop`、`record`、`fastforward`、`rewind`
- 仅限 Sky Q：`sidebar`、`dismiss`、`search`、`home`

在 YAML 中，一个基本示例如下所示：

{% example %}
action: |
  action: remote.send_command
  target:
    entity_id: remote.192_168_1_250
  data:
    command:
      - sky
      - tvguide
{% endexample %}
