---
description: 如何将 Honeywell Lyric 集成接入 Home Assistant。
ha_release: 2021.3
ha_domain: lyric
---

**Honeywell Lyric** {% term integration %} 将 Lyric 温控器平台接入 Home Assistant。

## 设置

要设置此集成，您首先**必须**使用与 Resideo 账户相同的电子邮箱地址在 Honeywell 注册一个开发者账户：

1. 前往[开发者网站](https://developer.honeywellhome.com)并注册一个账户。
2. 接下来，通过 `My Apps` 部分创建一个[新应用](https://developer.honeywellhome.com/user/me/apps/add)。
   1. 应用名称：您可以使用任何名称，但不能包含特殊字符。
   2. 回调 URL：`https://my.home-assistant.io/redirect/oauth`
   3. 该应用会自动获得批准。要查看 **Consumer Key** 和 **Consumer Secret** 的值，请选择该应用的名称。复制这些值，稍后您会用到它们。

{% details "I have manually disabled My Home Assistant" %}

如果您的安装中没有 [My Home Assistant](/home-assistant/integrations/my)，
您可以改用 `<HOME_ASSISTANT_URL>/auth/external/callback` 作为重定向 URI。

`<HOME_ASSISTANT_URL>` 必须与配置/身份验证过程中使用的地址相同。

内部示例：`http://192.168.0.2:8123/auth/external/callback`、`http://homeassistant.local:8123/auth/external/callback`。" 

{% enddetails %}

然后您就可以在 Home Assistant 中添加该集成。

{% include integrations/config_flow.md %}

集成设置时会要求输入 **Client ID** 和 **Client Secret**。它们对应您在 Honeywell 开发者网站上创建的应用中的 **Consumer Key** 和 **Consumer Secret** 值。详情请参阅[应用凭据](/home-assistant/integrations/application_credentials)。

{% important %}
在设置过程中，您将被重定向到 Honeywell 进行登录。请在此处使用您常用的 Resideo/Honeywell Home 账户，而不是您在开发者网站上创建的开发者账户。这是两个独立的账户，即使它们使用相同的电子邮箱地址。
{% endimportant %}

## 二进制传感器

此集成提供以下二进制传感器：

- **设备配对已启用**
  - **描述**：指示温控器是否处于配对模式，以及是否可以接受新的房间传感器配件。

## 选择（Select）

- **房间优先级**
  - **描述**：控制温控器使用哪个房间传感器进行温度读数。
  - **选项**：**Follow me**，以及每个已配对房间传感器的名称（例如“卧室”或“办公室”）。
  - **适用于**：至少配有一个房间传感器的 T9 和 T10 温控器。

## 传感器

此集成提供以下传感器：

- **室内温度**
  - **描述**：温控器报告的温度。

- **室内湿度**
  - **描述**：温控器报告的湿度。

- **室外温度**
  - **描述**：Lyric 报告的室外温度。

- **室外湿度**
  - **描述**：Lyric 报告的室外湿度。

- **下一时段时间**
  - **描述**：温控器下次切换到另一个设定点的时间。

- **设定点状态**
  - **描述**：温控器当前设定点的描述，例如 _Following Schedule_（跟随日程）、_Held Permanently_（永久保持）或 _Held until_（保持至）某个给定时间。

- **日程状态**
  - **描述**：温控器当前的日程状态，例如 _Resume_（恢复）。

对于与温控器配对的每个房间传感器配件，都会创建一组额外的传感器：

- **房间温度**
  - **描述**：房间传感器配件报告的温度。

- **房间湿度**
  - **描述**：房间传感器配件报告的湿度。

- **房间平均温度**
  - **描述**：在该房间中测得的平均温度。

## 开关

- **紧急供暖**
  - **描述**：打开或关闭紧急供暖。开启时，温控器的气候实体会将其模式显示为 **Heat**（制热）。关闭它会将温控器恢复为 **Heat**（制热）。
  - **适用于**：提供紧急供暖模式的温控器，通常是控制带有辅助热源的热泵的温控器。
