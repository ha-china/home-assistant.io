---
title: "用 MQTT 和 Home Assistant 让 SmartThings 更智能"
description: "Jer 和 St. John 介绍了他们如何将 SmartThings 与 Home Assistant 连接起来。"
date: 2016-02-09 0:44 -0700
date_formatted: "February 09, 2016"
author:
  - Jeremiah Wuenschel
  - St. John Johnson
categories: How-To MQTT
og_image: /images/blog/2016-02-smartthings/social.png
---


_这是一篇由 Home Assistant 用户 [Jeremiah Wuenschel](https://github.com/jer) 和 [St. John Johnson](https://github.com/stjohnjohnson) 撰写的客座文章。_

假设你拥有一个 [SmartThings][smartthings] Hub。你很可能是在想进入家庭自动化这个爱好领域时购买了它，因为它几乎兼容所有设备，并让你能够自动化__任何东西。__拥有它一周之后，你发现构建仪表盘和实现自动化需要编写的 Groovy 代码远超你的预期。然后某一天，你在浏览 [reddit][r/homeautomation] 时发现了 Home Assistant 的神奇之处！一个提供仪表盘、图表、对 Nest 的可用支持，以及真正简单的自动化的解决方案！

你花了一个周末把一切设置好，并向你的另一半炫耀，但最后在集成你现有的所有 SmartThings 设备时卡住了。现在该怎么办？我应该再买一个 Hub 吗？还是直接买一个 Z-Wave 适配器？

这就是我们介入的地方。我们想要一个解决方案，把 Home Assistant 的强大功能与几乎兼容所有设备的 SmartThings Hub 桥接起来。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-02-smartthings/splash.png'>
</p>

<!--more-->

## 术语表

这将是一篇关于设置我们的 SmartThings 桥接器的相当详细的教程。不过，有几个关键术语你_可能_还不熟悉：

- [MQTT][mqtt]：一种轻量级消息协议，用于监听和发布发生的事件。许多家庭自动化平台都内置了对它的支持[（尤其是 Home Assistant）][mqtt-ha]。
- [Docker][docker]：一种用于运行自包含应用程序的工具。无需安装任何依赖项，也无需担心冲突问题。在 Linux 和 macOS 上可以轻松安装。

## 设置桥接器

### MQTT

假设你已经让 Home Assistant 和 SmartThings 运行起来了，你首先需要运行一个 MQTT broker。开源领域有不少 [MQTT][mosquitto] [broker][emqttd] 可供选择。我们选择了 [Mosca][mosca]，因为它简单。

让 Mosca 运行起来几乎不需要做什么。最简单的方法是使用 [Docker][docker]，运行如下命令：

```bash
$ docker run \
    -d \
    --name="mqtt" \
    -v /opt/mosca:/db \
    -p 1883:1883 \
    matteocollina/mosca
```

这会在 Docker 容器内启动 Mosca，同时将 Mosca 的持久化存储保存在 `/opt/mosca` 中。默认配置就足以让一切启动并运行起来。

如果你不想折腾 Docker，并且能够顺利安装 node.js，那么[独立运行][mosca-standalone]的说明就是你所需要的全部内容。

### MQTT 桥接器

这是连接 MQTT 和 SmartThings 之间鸿沟的一小段魔法。它是一个 node.js 应用，与 Mosca 一样，使用 Docker 安装可能是最简单的方式：

```bash
$ docker run \
    -d \
    --name="mqtt-bridge" \
    -v /opt/mqtt-bridge:/config \
    -p 8080:8080 \
    stjohnjohnson/smartthings-mqtt-bridge
```

如果你想独立启动它，这个桥接器的代码[在 Github 上][mqtt-bridge]。

MQTT 桥接器只需要知道你的 MQTT broker 的位置。如果你按原样使用这些 Docker 命令，请编辑 `/opt/mqtt-bridge/config.yml`，使其如下所示：

```yaml
---
mqtt:
    host: <IP of the host>
```

重启桥接器，你就准备好了：

```bash
docker restart mqtt-bridge
```

### SmartThings 设备

下一步（也可能是最令人困惑的一步）是设备类型。前往 [Smart Things Device IDE][ide-dt] 并 `Create New Device Handler`。选择 `From Code` 并粘贴 [MQTT Bridge Device Code][devicetype]。点击 `Save`、`Publish`，然后 `For Me`。

现在安装你的新 Device Handler。回到 IDE 中的 `My Devices`，点击 `New Device`。输入一个名称，并为 Device Network Id 填入任意随机字符（稍后会自动更新）。对于 Type，滚动到列表底部，找到你刚创建的 `MQTT Bridge`。其他框随意填写即可。

回到 `My Devices`，在列表中点击你的新设备。这会打开一个页面，允许你编辑设备的 Preferences。点击 `edit` 并填写它要求的 3 项信息。

- MQTT Bridge IP Address：\<上一步中 MQTT 桥接器的 IP 地址>
- MQTT Bridge Port：\<如果你没有更改之前的命令，则为 8080>
- MQTT Bridge MAC Address：\<运行桥接器代码的机器的 MAC 地址>

这将在 SmartThings 和 MQTT 桥接器之间建立连接。

### SmartThings 应用

最后一步是设置 SmartApp。完成之后，任何已注册的设备都会开始将它们的事件发送到 MQTT。

前往 [Smart App IDE][ide-app]。点击 `New SmartApp`，然后 `From Code`。粘贴 [MQTT Bridge SmartApp code][smartapp] 并点击 `Save`。点击 `Publish`，然后 `For Me`。在 SmartThings 移动应用中，添加新的 SmartApp，并用你的设备和 MQTT 桥接器设备进行配置。点击 `done` 将使 SmartThings 订阅你的 MQTT broker，并开始事件的双向传播。

### 配置 Home Assistant

要通过 MQTT 将 SmartThings 设备添加到 Home Assistant，首先在 Home Assistant 中启用 MQTT：

```yaml
mqtt:
  broker: localhost
```

将 `localhost` 替换为正在运行的 MQTT broker 的位置。来自 MQTT 桥接器的设备会发布到路径 `smartthings/<Device Name>/<Attribute>`

例如，我的 Z-Wave 调光台灯在 SmartThings 中名为 "Fireplace Lights"。会发布以下主题：

| 主题 | 描述
| ----- | -----------
| smartthings/Fireplace Lights/level | 亮度（0-99）
| smartthings/Fireplace Lights/switch | 开关状态（on/off）

下面是一个 Home Assistant 配置示例：

```yaml
switch:
  platform: mqtt
  name: "Fireplace Lights"
  state_topic: "smartthings/Fireplace Lights/switch"
  command_topic: "smartthings/Fireplace Lights/switch"
  brightness_state_topic: "smartthings/Fireplace Lights/level"
  brightness_command_topic: "smartthings/Fireplace Lights/level"
  payload_on: "on"
  payload_off: "off"
  retain: true
```

我们建议为每个 MQTT 设备设置 `retain: true`，以便在连接断开时保持状态同步。

开始翻阅 Home Assistant 中的 [MQTT 组件][mqtt-ha]，找出哪些组件可以映射到发布到 MQTT 的新事件。

### 使用 Docker-Compose 进行配置

我们个人更倾向于使用单个 Docker-Compose 文件来启动整套软件。只需创建一个名为 `docker-compose.yml` 的文件，如下所示：

```yaml
mqtt:
    image: matteocollina/mosca
    ports:
        - 1883:1883

mqttbridge:
    image: stjohnjohnson/smartthings-mqtt-bridge
    volumes:
        - ./mqtt-bridge:/config
    ports:
        - 8080:8080
    links:
        - mqtt

homeassistant:
    image: homeassistant/home-assistant:latest
    ports:
        - 80:80
    volumes:
        - ./home-assistant:/config
        - /etc/localtime:/etc/localtime:ro
    links:
        - mqtt
```

这会按依赖顺序启动 home-assistant、MQTT 和桥接器。所有配置都可以引用 Docker 容器的名称，而无需使用 IP 地址（例如，在 Home Assistant 中 broker 主机使用 MQTT）。

### 工作原理

**HTTP 端点**：我们所能找到的与 SmartThings Hub 通信的方式实际上只有 2 种。最简单的方法是创建一个通过 OAuth 认证的 RESTful SmartApp，通过 HTTP 直接提供状态变更。这种方法实现起来相当简单，但它需要与 SmartThings 云服务通信，无法完全在你的局域网内完成。我们希望所有通信都保持在内部，因此想出了第二种方法。

**自定义设备类型：** SmartThings 的自定义设备类型允许开发者为 SmartThings Hub 直接通过本地网络接收的 HTTP 事件定义处理器。接收到的消息通过 MAC 地址进行认证，并且其载荷中可以包含任意字符串。由于一个设备类型（Device Type）只能绑定到单个设备，我们需要加入一个 SmartApp，以便在各个设备与我们特殊的 Home Assistant 桥接器设备之间转换事件。以下是我们目前所拥有的：

```text
Z-Wave Switch        |
Zigbee motion sensor |<---> Bridge App <---> Bridge Device Type <---> <Local network>
Z-Wave light bulb    |
```

在 Home Assistant 这边，有一个基于 MQTT 轻量级消息总线协议的强大平台可用。从灯到开关再到温度传感器，一切都可以在 Home Assistant 中定义为 MQTT 组件，因此它是一个方便的集成点。这需要一个 MQTT broker 来处理消息总线，以及最后一块用于在 SmartThings 支持的 HTTP 和 MQTT 之间进行转换的组件。

以下是最终的事件序列：

<p class='img'>
  <a href='/home-assistant/images/blog/2016-02-smartthings/SmartThings-HomeAssistant.png'>
    <img src='/home-assistant/images/blog/2016-02-smartthings/SmartThings-HomeAssistant.png' alt='SmartThings Bridge Sequence'>
  </a>
  SmartThings 桥接器事件序列
</p>

这些事件在途中要经过很多环节，但每一部分都只是一个在系统之间传递事件的简单转换层。

### 未来的改进

- **Raspberry Pi**：很多人希望让它在 Raspberry Pi 上运行。它只需要为 ARM 编译的二进制文件，因此我们计划在某个时候推出 ARM 兼容版本的容器。
- **MQTT 认证**：目前，MQTT 桥接器不知道如何向 MQTT 进行认证，因此仅支持无认证的 MQTT。如果你使用我们的 Docker Compose 配置，这个问题在一定程度上得到了缓解，因为 MQTT 的端口实际上并未公开共享。
- **MQTT 桥接器的认证**：目前，桥接器假定任何订阅者都是 SmartThings Hub。这需要加入适当的认证。

[mosquitto]: http://mosquitto.org/
[emqttd]: https://github.com/emqtt/emqttd
[mosca]: http://www.mosca.io/
[docker]: https://www.docker.com/
[mosca-standalone]: https://github.com/mcollina/mosca#standalone
[mqtt-bridge]: https://github.com/stjohnjohnson/smartthings-mqtt-bridge
[ide-dt]: https://graph.api.smartthings.com/ide/devices
[devicetype]: https://github.com/stjohnjohnson/smartthings-mqtt-bridge/blob/master/devicetypes/stj/mqtt-bridge.src/mqtt-bridge.groovy
[ide-app]: https://graph.api.smartthings.com/ide/apps
[smartapp]: https://github.com/stjohnjohnson/smartthings-mqtt-bridge/blob/master/smartapps/stj/mqtt-bridge.src/mqtt-bridge.groovy
[mqtt-ha]: /integrations/mqtt/
[smartthings]: http://smartthings.com
[r/homeautomation]: https://www.reddit.com/r/homeautomation
[mqtt]: https://en.wikipedia.org/wiki/MQTT
