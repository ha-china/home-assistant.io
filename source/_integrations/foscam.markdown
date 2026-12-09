---
description: 关于如何在 Home Assistant 中集成 Foscam IP 摄像头的说明。
ha_release: 0.7.3
ha_domain: foscam
---

**Foscam** {% term integration %} 集成允许您在 Home Assistant 中观看 [Foscam](https://www.foscam.com) IP 摄像头的实时视频流。

{% include integrations/config_flow.md %}

{% note %}
Foscam 在处理较长密码以及包含某些特殊符号的密码时似乎存在一些问题。请务必查阅您摄像头的文档。
{% endnote %}

## 支持的功能

### 实体（entity）
Foscam 集成提供以下实体。

#### 摄像头
- **视频流**
  - **描述**：大多数 Foscam IP 摄像头支持两路视频流，默认情况下 `Main` 流为高质量流，而 `Sub` 流为较低质量的流。这些视频流可以在摄像头偏好设置中进行配置。
  - **适用设备**：全部。
    
#### 开关
- **红外**
  - **描述**：控制摄像头的红外补光灯。
  - **适用设备**：全部。

- **设备指示灯**
  - **描述**：控制摄像头的状态指示灯。
  - **适用设备**：全部。

- **白光**
  - **描述**：控制摄像头的白光补光灯。
  - **适用设备**：配备白光照明的摄像头。
  - **备注**：由于目前尚无确定设备能力以条件性显示白光开关的机制，不支持的型号仍会显示该开关——但处于禁用状态。这将在未来的更新中改进。

- **警笛警报**
  - **描述**：控制设备的警报。
  - **适用设备**：全部。

- **图像翻转/镜像**
  - **描述**：切换设备上的图像翻转/镜像。
  - **适用设备**：全部。

- **休眠**
  - **描述**：切换休眠模式，启用后设备将进入休眠状态。
  - **适用设备**：全部。

- **HDR**
  - **描述**：切换摄像头的 HDR，启用后图像将在阴影和高光部分呈现更多细节。
  - **适用设备**：全部。

- **WDR**
  - **描述**：切换摄像头的 WDR，启用后图像将在阴影和高光部分呈现更多细节。
  - **适用设备**：全部。
    
#### 数字（number）
- **设备音量**
  - **描述**：调整设备提示音的音量，例如警报声和开/关机提示音。
  - **适用设备**：全部。

- **对讲音量**
  - **描述**：调整设备的对讲音量。
  - **适用设备**：全部。

{% include integrations/actions.md %}

## 示例

### 带控制功能的示例卡片

<p class='img'>
  <img src='/home-assistant/images/integrations/foscam/example-card.png' alt='Screenshot showing a foscam camera using a picture-elements with PTZ controls.'>
  示例展示了一个带有水平旋转（Pan）和垂直俯仰（Tilt）控制功能的 Foscam 摄像头。
</p>


使用以下卡片代码，您可以实现一个卡片，显示 Foscam 摄像头的实时视频画面，并在右下角提供移动摄像头的控制按钮。

```yaml
type: picture-elements
image: camera.bedroom
camera_image: camera.bedroom
camera_view: live
elements:
  - type: icon
    icon: "mdi:arrow-up"
    style:
      background: "rgba(255, 255, 255, 0.5)"
      right: 25px
      bottom: 50px
    tap_action:
      action: perform-action
      perform_action: foscam.ptz
      target:
        entity_id: camera.bedroom
      data:
        movement: up
  - type: icon
    icon: "mdi:arrow-down"
    style:
      background: "rgba(255, 255, 255, 0.5)"
      right: 25px
      bottom: 0px
    tap_action:
      action: perform-action
      perform_action: foscam.ptz
      target:
        entity_id: camera.bedroom
      data:
        movement: down
  - type: icon
    icon: "mdi:arrow-left"
    style:
      background: "rgba(255, 255, 255, 0.5)"
      right: 50px
      bottom: 25px
    tap_action:
      action: perform-action
      perform_action: foscam.ptz
      target:
        entity_id: camera.bedroom
      data:
        movement: left
  - type: icon
    icon: "mdi:arrow-right"
    style:
      background: "rgba(255, 255, 255, 0.5)"
      right: 0px
      bottom: 25px
    tap_action:
      action: perform-action
      perform_action: foscam.ptz
      target:
        entity_id: camera.bedroom
      data:
        movement: right
  - type: icon
    icon: "mdi:arrow-top-left"
    style:
      background: "rgba(255, 255, 255, 0.5)"
      right: 50px
      bottom: 50px
    tap_action:
      action: perform-action
      perform_action: foscam.ptz
      target:
        entity_id: camera.bedroom
      data:
        movement: top_left
  - type: icon
    icon: "mdi:arrow-top-right"
    style:
      background: "rgba(255, 255, 255, 0.5)"
      right: 0px
      bottom: 50px
    tap_action:
      action: perform-action
      perform_action: foscam.ptz
      target:
        entity_id: camera.bedroom
      data:
        movement: top_right
  - type: icon
    icon: "mdi:arrow-bottom-left"
    style:
      background: "rgba(255, 255, 255, 0.5)"
      right: 50px
      bottom: 0px
    tap_action:
      action: perform-action
      perform_action: foscam.ptz
      target:
        entity_id: camera.bedroom
      data:
        movement: bottom_left
  - type: icon
    icon: "mdi:arrow-bottom-right"
    style:
      background: "rgba(255, 255, 255, 0.5)"
      right: 0px
      bottom: 0px
    tap_action:
      action: perform-action
      perform_action: foscam.ptz
      target:
        entity_id: camera.bedroom
      data:
        movement: bottom_right
```

## 额外的 CGI 命令

支持 CGI 命令的 Foscam 网络摄像头可以由 Home Assistant 控制（[来源](https://community.jeedom.com/uploads/short-url/2A5aSBcCyoVZOdpiFC8HRDAOxqG.pdf)）。
