---
description: 如何将 ZoneMinder 集成到 Home Assistant。
ha_release: 0.31
ha_domain: zoneminder
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**ZoneMinder** {% term integration %} 会将 Home Assistant 与您的 [ZoneMinder](https://www.zoneminder.com) 实例连接起来。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [摄像头](#camera)
- [传感器](#sensor)
- [开关](#switch)

## 配置

要将该 {% term integration %} 添加到您的安装中，请将其添加到 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
zoneminder:
  - host: ZM_HOST
```

{% configuration %}
host:
  description: 您的 ZoneMinder 服务器的主机（及可选端口），不包括协议方案。
  required: true
  type: string
path:
  description: 您的 ZoneMinder 安装路径。
  required: false
  type: string
  default: "`/zm/`"
path_zms:
  description: 用于流媒体传输的 CGI 脚本路径。此路径应与 ZM 的“Paths”设置中的 `PATH_ZMS` 一致。
  required: false
  type: string
  default: "`/zm/cgi-bin/nph-zms`"
ssl:
  description: 如果您的 ZoneMinder 安装使用 SSL，请设置为 `true`。
  required: false
  type: boolean
  default: false
verify_ssl:
  description: 验证端点的证书。
  required: false
  type: boolean
  default: true
username:
  description: 您的 ZoneMinder 用户名。
  required: false
  type: string
password:
  description: 您的 ZoneMinder 密码。如果 ZM 中启用了 `OPT_USE_AUTH`，则此项为必填。
  required: false
  type: string
{% endconfiguration %}

### 完整配置

```yaml
# Example configuration.yaml entry
zoneminder:
  - host: ZM_HOST
    path: ZM_PATH
    path_zms: ZM_PATH_ZMS
    ssl: true
    verify_ssl: true
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
```

{% include integrations/actions.md %}

## 二进制传感器

`zoneminder` 二进制传感器平台可让您监控 [ZoneMinder](https://www.zoneminder.com) 安装的可用性。

创建的每个 binary_sensor 将以配置 [ZoneMinder 集成](/home-assistant/integrations/zoneminder/)时使用的主机名命名。

## 摄像头

`zoneminder` 摄像头平台可让您监控 [ZoneMinder](https://www.zoneminder.com) 摄像头的当前视频流。

### 配置

要进行设置，请将以下信息添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
camera:
  - platform: zoneminder
```

## 传感器

`zoneminder` 传感器平台可让您监控 [ZoneMinder](https://www.zoneminder.com) 安装的当前状态，包括事件数量、摄像头的当前状态以及 ZoneMinder 当前的运行状态。

要进行设置，请将以下信息添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: zoneminder
    include_archived: false
```

{% configuration %}
include_archived:
  description: 是否在事件计数中包含已归档的 ZoneMinder 事件。
  required: false
  default: false
  type: boolean
monitored_conditions:
  description: 要在前端显示的事件计数传感器。
  required: false
  type: list
  keys:
    all:
      description: 所有事件。
    month:
      description: 最近一个月的事件。
    week:
      description: 最近一周的事件。
    day:
      description: 最近一天的事件。
    hour:
      description: 最近一小时的事件。
{% endconfiguration %}

## 开关

`zoneminder` 开关平台允许您切换连接到 [ZoneMinder](https://www.zoneminder.com) 实例的所有摄像头的当前功能。

{% important %}
您必须已配置 [ZoneMinder 集成](/home-assistant/integrations/zoneminder/)才能使用此功能；如果启用了 ZoneMinder 身份验证，则集成配置中指定的账户必须拥有“System”的“Edit”权限。
{% endimportant %}

要启用此开关，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: zoneminder
    command_on: Modect
    command_off: Monitor
```

{% configuration %}
command_on:
  description: 打开时您希望摄像头运行的功能。
  required: true
  type: string
command_off:
  description: 关闭时您希望摄像头运行的功能。
  required: true
  type: string
{% endconfiguration %}

{% note %}
ZoneMinder 默认安装的功能有：None、Monitor、Modect、Record、Mocord、Nodect。
{% endnote %}
