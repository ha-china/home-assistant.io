---
description: 有关如何将 DoorBird 视频门铃与 Home Assistant 集成的说明。
ha_release: 0.54
ha_domain: doorbird
---

**DoorBird** {% term integration %} 允许您将 [DoorBird](https://www.doorbird.com/) 设备集成到 Home Assistant 中。

Home Assistant 目前支持以下设备类型：

- [摄像头](#camera) - 查看实时视频。
- [图像](#image) - 查看最后一次门铃响铃和最后一次运动的图像。
- [按钮](#button) - 控制继电器和低光照/夜视（IR）阵列，并重置收藏夹。
- [事件](#event) - 监控门铃响铃和运动事件。

## 设置

建议在您的 DoorBird App/网页门户上设置一个新的专用账户，供 Home Assistant 使用。本文档中的说明专门针对 DoorBird iOS/Android 应用。不过，大多数操作也可以通过基于 Web 的 [DoorBird - WebAdmin](https://webadmin.doorbird.com) 门户并使用您的 DoorBird 管理员账户登录来执行。

要设置用于 Home Assistant 的新账户，请打开 DoorBird App，并选择 **设置**（齿轮图标）> **管理** > **登录**（使用您的 DoorBird App 管理详细信息）。在 **用户** 部分下，选择 **添加**。这个新用户账户需要启用特定权限（取决于您想要的功能）。权限可以在 **权限** 下找到。建议启用以下权限（或根据您的需求进行调整：

- "Watch Always"（实时视图）
- "History"（最后一次运动）
- "Motion"（最后一次运动）
- "API-Operator"（至少需要启用此项）

{% include integrations/config_flow.md %}

## 事件

可以为每个已配置的 DoorBird 设备独立定义事件。这些事件将在设备上注册，并可通过 DoorBird 应用附加到计划中。

对于新安装，将自动创建并配置 `doorbell` 和 `motion` 事件。如果您不需要任何其他事件，可以跳过配置计划。
有关如何配置计划的详细信息，请参阅下面的[计划](#schedules)部分。

事件名称将带有 `doorbird_devicename` 前缀。例如，设备 'Driveway Gate' 的示例事件 `doorbell` 在 Home Assistant 中将显示为 `doorbird_devicename_doorbell`。这是为了防止与其他事件发生冲突。

有关如何在自动化中使用事件名称的详细信息，请参阅下面的[自动化示例](#automation-example)部分。

{% important %}
除 `doorbell` 和 `motion` 之外的事件，在通过 DoorBird 应用定义计划之前，不会在 Home Assistant 中收到。
{% endimportant %}

### 清除已注册的事件

可以通过按下 `Reset favorites` 按钮来清除 DoorBird 设备上的事件。

清除设备事件将需要再次执行上述配置步骤。它也可能影响您与 DoorBird 设备一起使用的其他第三方应用程序。它不会以任何方式破坏官方移动应用，因此移动推送通知仍将正常工作。

### 事件数据

每个事件都将包含触发该事件的 DoorBird 设备的实时图像和视频 URL。这些 URL 可以在事件数据中找到，并且在自动化动作中很有用。例如，您可以在通知中使用 `html5_viewer_url`，以直接链接到触发自动化的设备的实时视图。

`event_data` 上可用的键如下：

- `timestamp`
- `live_video_url`
- `live_image_url`
- `rtsp_live_video_url`
- `html5_viewer_url`

{% note %}
事件中的 URL 将基于用于连接 DoorBird 设备的配置。从网络外部连接的能力将取决于您的配置。
{% endnote %}

## 计划

一旦事件已在 DoorBird 设备上注册，就必须使用 Android 或 iOS 上的官方 DoorBird 应用或 [DoorBird - WebAdmin](https://webadmin.doorbird.com) 门户将它们附加到计划中。目前，门铃、运动、继电器和 RFID 事件（在支持的 DoorBird 设备上）都有可用的计划。本质上，您可以通过配置动作/事件（通过启用计划）来启用从 DoorBird 设备到 Home Assistant DoorBird API 的 HTTP(S) 调用。

可以通过导航到 DoorBird 应用（Android 或 iOS）的以下区域来找到计划：

**设置**（齿轮图标）> **管理** > **登录**（使用您的 App 管理详细信息）>（在 **专家设置** 下）门铃计划。

- `Push notification`
- `Trigger Relay ("Relay 1" or "Relay 2")`
- `HTTP(S) Calls (button, motion/movement, RFID)`

单击左上角的下拉按钮，然后选择您特定的“操作计划”（如上所列）。根据您的选择，您可能需要单击中心标题以查看子类别菜单。

在所需事件上，您应该能够指定希望将事件发送到 Home Assistant 的时间块。如果您希望事件始终发送，可以使用右上角的方块来填充整个计划。事件将在蓝色时间块发送到 Home Assistant。

注意：请记住为您注册的每种事件类型完成上述计划分配步骤。如果您正在为已注册的 RFID 标签配置 HTTP 调用计划，则必须为每个 RFID 标签启用/配置计划。

## 自动化示例

下面的示例自动化显示了当有人按下 DoorBird 呼叫按钮时如何打开灯：

```yaml
- alias: "Doorbird Ring"
  triggers:
    - trigger: state
      entity_id: event.doorbird_driveway_gate_somebody_pressed_the_button
  actions:
    - action: light.turn_on
      target:
        entity_id: light.side_entry_porch
```

您还可以基于 DoorBird RFID 扫描器成功触发（按 RFID 标签配置）和运动事件创建自动化动作。

## 摄像头

`doorbird` 摄像头平台为来自 DoorBird 设备的实时视频提供一个实体。

支持该功能的型号（例如 D11x 系列）还提供 1080p 的实时视频。这可作为单独的 **Live 1080p** 摄像头实体使用，该实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

最后一次门铃响铃和最后一次运动的静态图像可作为[图像](#image)实体使用。

## 图像

`doorbird` 图像平台为最后一次门铃响铃图像提供一个实体，并为来自 DoorBird 设备的最后一次运动图像提供一个实体。
每当门铃响铃或运动事件触发时，每个图像都会刷新。

{% important %}
仅当您的 DoorBird 设备向 Home Assistant 发送门铃响铃和运动事件时，图像实体才会更新。请确保已设置这些[事件](#events)，否则图像将不会刷新。
{% endimportant %}

## 按钮

`doorbird` 按钮平台为每个连接的继电器提供一个实体，为低光照/夜视（IR）阵列提供一个实体，并为重置 DoorBird 设备上的收藏夹提供一个实体。

## 事件

`doorbird` 事件平台为每个在[计划](#schedules)中配置了 HTTP(S) 调用的门铃或运动事件提供一个实体。
