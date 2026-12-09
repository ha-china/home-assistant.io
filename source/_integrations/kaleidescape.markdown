---
description: 从 Home Assistant 控制 Kaleidescape 电影播放机，并在自动化中使用其播放和视频传感器。
ha_release: '2022.4'
ha_domain: kaleidescape
---

**Kaleidescape** {% term integration %} 集成让您可以从 Home Assistant 控制并自动化 [Kaleidescape](https://www.kaleidescape.com/) 电影播放机。您可以查看正在播放的内容、向播放机发送遥控命令，并在自动化中使用当前电影的播放和视频信息。

自动化的一些应用场景包括：

- 播放和暂停电影时设置灯光场景。
- 电影片头字幕开始时调亮灯光。
- 画面宽高比变化时控制投影遮幅系统。
- 视频分辨率变化时控制镜头系统或视频缩放器。

## 支持的设备

该集成支持带有电影区域（movie zone）的 Kaleidescape 播放机，例如 Strato、Alto、Cinema One 和 Premiere 电影播放机。Strato 播放机支持在 Home Assistant 中自动发现。

## 不支持的设备

- 没有电影区域的 Kaleidescape 组件，例如服务器、Disc Vault 和 Premiere 音乐播放机。
- 与 Kaleidescape Co-Star 配合使用的 Premiere 播放机。它们由所连接的 Strato 播放机控制，因此无法直接控制。

{% include integrations/config_flow.md %}

## 支持的功能

**Kaleidescape** 集成为每台播放机提供以下实体。

### 媒体播放器

该集成为播放机创建一个[媒体播放器](/home-assistant/integrations/media_player/)实体。它显示正在播放的电影的标题、封面、时长和播放位置。您可以用它来打开和关闭播放机，以及播放、暂停、停止和跳转到下一章或上一章。

### 遥控器

该集成为播放机创建一个[遥控器](/home-assistant/integrations/remote/)实体。将其与[**发送遥控命令**](/home-assistant/actions/remote.send_command/)动作配合使用，可以发送以下命令。

导航：

- `up`、`down`、`left`、`right`：在屏幕显示界面上移动高亮位置。
- `select`：选择当前高亮的项目。
- `cancel`：通过关闭当前页面、对话框或文本输入框返回。在电影播放期间，这会停止播放电影。
- `menu_toggle`：显示或隐藏 Kaleidescape 菜单。正在播放的电影会在菜单后面继续播放。

播放：

- `play`：开始播放。扫描后，此命令会恢复正常播放速度。
- `pause`：暂停播放，如果已处于暂停状态则恢复播放。
- `stop`：停止播放电影。播放机会记住您的播放位置，以便稍后继续播放。
- `next`：跳转到下一章。
- `previous`：返回当前章节的开头。发送两次可跳转到上一章。
- `replay`：向后跳转 10 秒。
- `scan_forward`、`scan_reverse`：快进或快退。每重复一次，速度在 2×、4× 和 8× 之间循环切换。发送 `play` 可恢复正常播放速度。
- `intermission_toggle`：显示或隐藏中场休息画面。显示它会暂停电影，并且**媒体位置**（Media location）传感器会变为 `intermission`。
- `status_and_settings`：在播放期间显示或隐藏电影叠加层。使用 `left` 和 `right` 在其页面之间切换，例如音频和字幕。当没有电影在播放时，这会打开系统状态视图。

电影视图：

- `go_movies`：显示一个电影视图。如果已经显示某个电影视图，则切换到下一个。
- `go_movie_list`：显示电影列表（Movie List）视图。
- `go_movie_covers`：显示电影封面（Movie Covers）视图。
- `go_movie_collections`：显示电影合集（Movie Collections）视图。

在具有简化屏幕显示界面的播放机上（例如处于独立模式的 Strato V），`go_movies`、`go_movie_list` 和 `go_movie_covers` 会改为显示“准备播放”或横向合集视图。当该视图已处于活动状态时，再次发送 `go_movies` 没有任何效果。

在电影播放期间发送电影视图命令会停止播放电影。播放机会记住您的播放位置，以便稍后继续播放。

一个典型的动作可能如下例所示，它向设备发送 `select` 命令以选择当前高亮的项目。

{% example %}
action: |
  action: remote.send_command
  target:
    entity_id: remote.kaleidescape_theater
  data:
    command: select
{% endexample %}

### 传感器

该集成创建以下[传感器](/home-assistant/integrations/sensor/)实体。它们默认全部启用。除**媒体位置**（Media location）、**播放状态**（Play status）和**播放速度**（Play speed）外，其余均为诊断实体。

- **媒体位置**（Media location）
  - **描述**：当前电影中的位置。
  - **值**：`none`、`content`、`intermission`、`credits`、`disc_menu`
- **播放状态**（Play status）
  - **描述**：当前电影的播放状态。
  - **值**：`none`、`paused`、`playing`、`forward`、`reverse`
- **播放速度**（Play speed）
  - **描述**：当前电影的扫描速度。
  - **值**：未扫描时为 `0`，正向或反向扫描时为 `1`（最慢）到 `3`（最快）之间的整数
- **视频模式**（Video mode）
  - **描述**：播放机 HDMI 输出的视频模式。
  - **值**：
    - `none`：无输出，或不在此列表中的视频模式。
    - `480i60_4:3`
    - `480i60_16:9`
    - `480p60_4:3`
    - `480p60_16:9`
    - `576i50_4:3`
    - `576i50_16:9`
    - `576p50_4:3`
    - `576p50_16:9`
    - `720p60_ntsc_hd`
    - `720p50_pal_hd`
    - `1080i60_16:9`
    - `1080i50_16:9`
    - `1080p60_16:9`
    - `1080p50_16:9`
    - `1080p24_16:9`
    - `480i60_64:27`
    - `576i50_64:27`
    - `1080i60_64:27`
    - `1080i50_64:27`
    - `1080p60_64:27`
    - `1080p50_64:27`
    - `1080p23976_64:27`
    - `1080p24_64:27`
    - `3840x2160p23976_16:9`
    - `3840x2160p23976_64:27`
    - `3840x2160p30_16:9`
    - `3840x2160p30_64:27`
    - `3840x2160p60_16:9`
    - `3840x2160p60_64:27`
    - `3840x2160p25_16:9`
    - `3840x2160p25_64:27`
    - `3840x2160p50_16:9`
    - `3840x2160p50_64:27`
    - `3840x2160p24_16:9`
    - `3840x2160p24_64:27`
- **视频色彩 EOTF**（Video color EOTF）
  - **描述**：当前电影的电光转换函数（EOTF）。
  - **值**：`unknown`、`sdr`、`hdr`、`smtpest2084`（HDR10）
  - **支持的播放机**：Strato、Alto
- **视频色彩空间**（Video color space）
  - **描述**：当前电影的色彩空间。
  - **值**：`default`、`rgb`、`bt601`、`bt709`、`bt2020`
  - **支持的播放机**：Strato、Alto
- **视频色彩深度**（Video color depth）
  - **描述**：当前电影的色彩深度。
  - **值**：`unknown`、`24bit`、`30bit`、`36bit`
  - **支持的播放机**：Strato、Alto
- **视频色彩采样**（Video color sampling）
  - **描述**：当前电影的色度采样。
  - **值**：`none`、`rgb`、`ycbcr422`、`ycbcr444`、`ycbcr420`
  - **支持的播放机**：Strato、Alto
- **屏幕遮幅比例**（Screen mask ratio）
  - **描述**：当前电影画面的宽高比。
  - **值**：`none`、`1.33`、`1.66`、`1.78`、`1.85`、`2.35`
- **屏幕遮幅顶部裁切相对值**（Screen mask top trim relative）
  - **描述**：顶部裁切值，相对于**屏幕遮幅比例**（Screen mask ratio）传感器报告的宽高比。正值使遮幅向屏幕中心移动。
  - **值**：屏幕高度的百分比，介于 -99.9% 和 +99.9% 之间
- **屏幕遮幅底部裁切相对值**（Screen mask bottom trim relative）
  - **描述**：底部裁切值，相对于**屏幕遮幅比例**（Screen mask ratio）传感器报告的宽高比。正值使遮幅向屏幕中心移动。
  - **值**：屏幕高度的百分比，介于 -99.9% 和 +99.9% 之间
- **屏幕遮幅保守比例**（Screen mask conservative ratio）
  - **描述**：比**屏幕遮幅比例**（Screen mask ratio）传感器更保守的画面宽高比估计值。
  - **值**：与**屏幕遮幅比例**（Screen mask ratio）相同
- **屏幕遮幅顶部绝对值**（Screen mask top mask absolute）
  - **描述**：顶部遮幅的位置，从屏幕顶部开始测量。
  - **值**：屏幕高度的百分比，介于 0% 和 100% 之间
- **屏幕遮幅底部绝对值**（Screen mask bottom mask absolute）
  - **描述**：底部遮幅的位置，从屏幕底部开始测量。
  - **值**：屏幕高度的百分比，介于 0% 和 100% 之间
- **Cinemascape 遮幅**（Cinemascape mask）
  - **描述**：CinemaScape 画框宽高比，以百分之一为单位。例如，4:3 为 `133`，16:9 为 `178`。
  - **值**：介于 `0` 和 `999` 之间的整数
  - **备注**：仅在 CinemaScape 模式处于活动状态时更新。
- **Cinemascape 模式**（Cinemascape mode）
  - **描述**：播放机设置的 CinemaScape 模式。
  - **值**：`none`、`anamorphic`、`letterbox`、`native`

有关传感器值的更多详细信息，请参阅 Kaleidescape 的[控制协议参考手册](https://www.kaleidescape.com/go/control-protocol)。

## Kaleidescape 自动化示例

{% include docs/paste_yaml_tip.md %}

### 自动化：电影内容结束时调亮灯光

当**媒体位置**（Media location）传感器从 `content` 变为其他值（例如 `credits` 或 `intermission`）时，此自动化会激活一个灯光场景。

- **触发器**：实体：状态
  - **目标**：Kaleidescape Theater 媒体位置（`sensor.kaleidescape_theater_media_location`）
  - **从**：content
- **动作**：激活场景
  - **目标**：Theater 灯光（`scene.theater_lights`）

{% details "YAML example for turning up the lights when the movie content ends" %}

{% example %}
automation: |
  alias: "Turn up the lights when the movie content ends"
  triggers:
    - trigger: state
      entity_id: sensor.kaleidescape_theater_media_location
      from: content
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.theater_lights
{% endexample %}

{% enddetails %}

## 数据更新

播放机会在变化发生时立即推送到 Home Assistant，因此该集成无需{% term polling poll %}播放机。如果与播放机的连接断开，该集成会每 5 秒尝试重新连接。在断开连接期间，媒体播放器实体将不可用。

## 已知限制

- 视频色彩传感器仅由 Strato 和 Alto 播放机报告。在其他播放机上，它们保持默认值。

## 故障排除

{% details "The player is not discovered" %}

### 症状：未发现播放机

播放机未作为已发现的设备出现在**设置** > **设备与服务**中。

#### 描述

Home Assistant 会在您的本地网络上发现播放机，然后连接到播放机以检查它是否具有电影区域。无法访问的播放机，或没有电影区域的组件，将不会显示。

#### 解决方案

1. 确保播放机已打开，并与 Home Assistant 连接到同一网络。发现功能无法跨不同网络或 VLAN 工作。
2. 确保 Home Assistant 可以通过 TCP 端口 10000 访问播放机，例如通过防火墙。
3. 检查播放机是否为[受支持的设备](#supported-devices)。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
