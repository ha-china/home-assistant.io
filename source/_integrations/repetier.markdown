---
description: 将 Repetier-Server 传感器添加到 Home Assistant 的说明。
ha_release: 0.94
ha_domain: repetier
---

[Repetier-Server](https://www.repetier-server.com/) 是一个 3D 打印机/CNC 服务器，能够在同一台服务器上控制多台设备。
此集成负责与服务器的主要集成。

目前在 Home Assistant 中支持以下设备类型：

- 传感器（sensor）

## 配置

```yaml
repetier:
  - host: REPETIER_HOST
    api_key: YOUR_API_KEY
```

{% configuration %}
repetier:
  description: Repetier 集成
  type: list
  required: true
  keys:
    host:
      description: Repetier-Server 的主机 IP 或主机名。
      required: true
      type: string
    api_key:
      description: 用于连接 Repetier-Server 的用户的 API 密钥
      required: true
      type: string
    port:
      description: 用于连接主机的端口
      required: false
      type: integer
      default: 3344
    sensors:
      description: 传感器的配置。
      required: false
      type: map
      keys:
        monitored_conditions:
          description: 要启用的传感器。
          type: list
          default: all
          keys:
            "current_state":
              description: 当前状态的文本。
            "extruder_temperature":
              description: 所有可用挤出机的温度。这些将显示为 `printer_name_extruder_N`。
            "bed_temperature":
              description: 所有可用加热床的温度。这些将显示为 `printer_name_bed_N`。
            "chamber_temperature":
              description: 所有可用加热腔室的温度。这些将显示为 `printer_name_chamber_N`。
            "current_job":
              description: 在状态中返回当前任务的完成百分比，并将当前任务信息作为属性返回。
            "job_start":
              description: 任务开始的时间戳。
            "job_end":
              description: 预计的任务结束时间戳。
{% endconfiguration %}

多个 Repetier 服务器的示例：

```yaml
repetier:
  - host: REPETIER_HOST
    api_key: YOUR_API_KEY
    sensors:
      monitored_conditions:
        - 'current_state'
        - 'current_job'
  - host: REPETIER_HOST
    api_key: YOUR_API_KEY
    port: 3344
```

如果 Repetier-Server 主机配备了网络摄像头，也可以将其添加进来。

```yaml
camera:
  - platform: mjpeg
    name: Repetier
    still_image_url: http://YOUR_REPETIER_HOST_IP:8080/?action=snapshot
    mjpeg_url: http://YOUR_REPETIER_HOST_IP:8080/?action=stream
```

### 获取 API 密钥

要生成所需的 API 密钥，请执行以下操作：

- 进入 Repetier Server 网页控制台
- 点击设置图标（齿轮图标）
- 选择 User Profiles（用户配置文件）。
- 创建一个新用户，取消勾选所有选项，然后点击 Create User（创建用户）。
- 编辑新创建的用户，记下该用户的 API 密钥，这就是在 Home Assistant 设置中要使用的密钥。
