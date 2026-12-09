---
description: 在 Home Assistant 中启用 PlayStation Network 支持的说明
ha_release: 2025.7
ha_domain: playstation_network
related:
  - url: https://playstation.com/
    title: Playstation
---

**PlayStation Network** {% term integration %} 集成可让您将当前正在玩的游戏信息无缝集成到 Home Assistant 中。

## 关于 PlayStation Network

PlayStation Network（PSN）是由 [Sony Interactive Entertainment](https://en.wikipedia.org/wiki/Sony_Interactive_Entertainment) 提供的数字媒体娱乐服务。它允许用户享受各种与游戏相关的服务，例如购买游戏、下载内容以及与其他玩家联机。

## 如何使用此集成

**PlayStation Network** {% term integration %} 集成可让您将当前正在玩的游戏信息集成到 Home Assistant 中。您可以在 Home Assistant 仪表盘上显示游戏标题和封面图。

## 前提条件

- 要设置 PlayStation Network 集成，您必须首先拥有一个有效的 PlayStation Network 账户。您可以在 [PlayStation® 官方网站](https://playstation.com/) 注册账户。
- 在设置过程中，Home Assistant 会要求您提供 NPSSO 令牌。要获取该令牌，请在浏览器中登录 [playstation.com](https://playstation.com/)，然后在同一浏览器中打开 [Sony NPSSO endpoint](https://ca.account.sony.com/api/v1/ssocookie)。该页面会返回一个包含 `npsso` 值的 JSON 响应。将该值复制到 Home Assistant 配置流程中。请像对待密码一样对待 NPSSO 令牌：不要分享或公开它。
- NPSSO 令牌的有效期为两个月。一旦过期，集成将自动提示您重新进行身份验证。

{% note %}

获取 NPSSO 令牌后，请不要退出 PlayStation 网站。退出登录会使令牌失效，需要在 Home Assistant 下次重启时或最多 7 天后重新进行身份验证。

建议（尤其是当您在 Home Assistant 中配置了多个 PlayStation 账户时）使用无痕或隐私浏览器窗口获取令牌，并在之后关闭该窗口。

{% endnote %}

{% include integrations/config_flow.md %}

### 登录 PlayStation Network

{% configuration_basic %}
"NPSSO Token":
  description: "在浏览器中成功登录 PlayStationNetwork 后，提供您的 NPSSO 令牌。"
  required: true
  type: string
{% endconfiguration_basic %}

## 支持的功能

### 媒体播放器

- **PlayStation 主机**：对于您连接到 PlayStation Network 的每台[受支持的 PlayStation 主机](#supported-devices)，都会创建一个媒体播放器。当前正在玩的游戏的封面图和标题将会被填充。

### 传感器

- **Online ID**：显示您的 PlayStation Network ID 和当前头像。
- **Trophy level**：显示您当前的 PlayStation 奖杯等级。
- **Next Level**：以百分比显示您距离下一个 PlayStation 奖杯等级的进度。
- **Platinum trophies**：显示您获得的白金奖杯总数。白金奖杯是在游戏中解锁所有其他奖杯后获得的。
- **Gold trophies**：显示您获得的金奖杯总数，金奖杯是因游戏中的重大成就而获得的。
- **Silver trophies**：显示您收集的银奖杯数量，通常对应中等程度的成就。
- **Bronze trophies**：显示您获得的铜奖杯数量，通常对应基础或游戏早期的成就。
- **Last online**：显示您最后一次在线的时间。
- **Online status**：指示您当前在 PlayStation Network 上的可用状态。状态选项包括 *Online*（在线）、*Offline*（离线）、*Away*（离开）和 *Online on PS App*（在 PS App 上在线）。
- **Now playing**：显示您当前正在玩的游戏的标题。
  
### 二进制传感器

- **Subscribed to PlayStation Plus**：指示您是否拥有有效的 PlayStation Plus 会员资格。

### 图像

- **Avatar**：显示您当前的头像。
- **Share profile**：生成一个包含您个人资料分享链接的二维码。
- **Now playing**：如果您正在玩游戏，则显示当前游戏标题的图像。

### 通知器

**PlayStation Network** 集成会为您的好友列表中的每位好友以及您所在的每个群组创建一个 notify 实体（entity）。
您可以使用 `notify.send_message` {% term action %} 动作向好友或群组发送消息。

有关使用通知的更多信息，请参阅[自动化入门](/home-assistant/getting-started/automation/)页面。

## 跟踪好友的在线状态

**PlayStation Network 集成**允许跟踪您好友的在线状态。要添加好友，请前往 {% my integration domain="playstation_network" title="**Settings** > **Devices & services** > **PlayStation Network**" %} 并选择 **{% icon "mdi:plus" %} Add friend**。

添加好友后，将创建一个包含以下实体（entity）的新设备：

### 传感器

- **Online ID**：显示好友的 PlayStation Network ID 及其当前头像。
- **Online status**：指示好友当前在 PlayStation Network 上的可用状态。
- **Last online**：显示好友最后一次在线的时间。
- **Now playing**：显示好友当前正在玩的游戏的标题。
- **Trophy level**：好友当前的 PlayStation 奖杯等级。
- **Next Level**：好友距离下一个 PlayStation 奖杯等级的进度。
- **Platinum, gold, silver, and bronze trophies**：好友获得的白金、金、银、铜奖杯总数。

### 图像

- **Avatar**：显示好友当前的头像。
- **Now playing**：如果好友正在玩游戏，则显示当前游戏标题的图像。

## 数据更新

此集成每 30 秒从 PlayStation Network 获取一次数据，以确保及时更新。

好友状态更新每 180 秒进行一次。如果配置的好友超过 20 个，更新间隔将逐渐增加，以避免超出 API 速率限制。

## 已知限制

PlayStation Network 的速率限制为每 15 分钟 300 次请求。

此集成在每次数据更新（每 30 秒）时发出 3 次请求。目前这远低于速率限制，但随着集成的发展，仍留有添加更多请求的空间。

请牢记这些限制，以避免超出 PlayStation Network 的请求配额。

每台设备的 Active 状态仅通过 API 报告最后使用的设备。例如，如果您在 PS4 上开始玩游戏，然后在不关机的情况下在 PS5 上启动游戏，API 将仅报告您的 PS5 状态。

## 支持的设备

以下设备已知受此集成支持：

- PlayStation 5
- PlayStation 4
- PlayStation 3
- PlayStation Vita
- PlayStation PC

## 不支持的设备

以下设备不受此集成支持：

- PlayStation Portable
- 其他 PlayStation 系统变体（PlayStation TV）或不支持 PlayStation Network 的旧系统

## 使用场景

您可以在仪表盘上以封面图的形式显示您当前正在玩的游戏。

## 移除集成

此集成可以通过以下步骤移除：

{% include integrations/remove_device_service.md %}
