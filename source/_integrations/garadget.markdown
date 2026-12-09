---
description: 在 Home Assistant 中集成 Garadget 卷帘门的说明。
ha_release: 0.32
ha_domain: garadget
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Garadget** {% term integration %} 集成让您可以通过 Home Assistant 控制 [Garadget](https://www.garadget.com/) 车库门。

## 配置

要在您的安装中启用 Garadget 卷帘门，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry

 cover:
  - platform: garadget
    covers:
      first_garage:
        device: 190028001947343412342341
        username: YOUR_USERNAME
        password: YOUR_PASSWORD
        name: first_garage
      second_garage:
        device: 4c003f001151353432134214
        access_token: df4cc785ff818f2b01396c44142342fccdef
        name: second_garage

```

{% configuration %}
covers:
  description: 您的车门列表。
  required: true
  type: list
  keys:
    device:
      description: 这是来自您的 Garadget 门户的设备 ID。可以在 Garadget 网站或移动应用程序的 Settings（设置）部分找到。
      required: true
      type: string
    username:
      description: 您的 Garadget 账户用户名。与 `password` 一起使用可自动获取 `access_token`。
      required: false
      type: string
    password:
      description: 您的 Garadget 账户密码。与 `username` 一起使用可自动获取 `access_token`。
      required: false
      type: string
    access_token:
      description: 从您的 Garadget 账户生成的 `access_token`。要获取 `access_token`，请在登录 Garadget 网站时使用网页浏览器开发者工具中的网络（network）标签页。提供此值时，则无需 `username` 和 `password`。
      required: false
      type: string
    name:
      description: 在前端使用的名称，否则将使用在 Garadget 中配置的名称。
      required: false
      default: Garadget
      type: string
{% endconfiguration %}

## 示例

<p class='img'>
  <img src='/home-assistant/images/integrations/garadget/cover_garadget_details.png' />
</p>

```yaml
# Related configuration.yaml entry
cover:
  - platform: garadget
    covers:
      garadget:
        device: 190028001947343412342341
        access_token: !secret garadget_access_token
        name: Garage door

template:
  - sensor:
    - name: Garage door state
      state: "{{ states('cover.garage_door') }}"
    - name: Garage door state since
      state: "{{ state_attr('cover.garage_door', 'time_in_state') }}"
    - name: Garage door WiFi signal strength
      state: "{{ state_attr('cover.garage_door', 'wifi_signal_strength') }}"
      unit_of_measurement: "dB"

group:
  garage_door:
    name: Garage door
    entities:
      - cover.garage_door
      - sensor.garage_door_status
      - sensor.garage_door_time_in_state
      - sensor.garage_door_wifi_signal_strength

customize:
  sensor.garage_door_time_in_state:
    icon: mdi:timer-sand
  sensor.garage_door_wifi_signal_strength:
    icon: mdi:wifi
```

一些 Garadget 传感器可能会在 **Activity**（活动）部分造成大量杂乱信息。请在您的 {% term "`configuration.yaml`" %} 中使用这段代码来排除这些条目。

```yaml
logbook:
  exclude:
    entities:
      - sensor.garage_door_time_in_state
      - sensor.garage_door_wifi_signal_strength
```

从固件版本 1.17 开始，Garadget 设备原生支持 MQTT。这些选项允许最终用户以以下方式配置设备：“仅云端”、“云端和 MQTT”或“仅 MQTT”。

要将 Garadget 配置为 MQTT 卷帘门：

```yaml
mqtt:
  cover:
    - name: "Garage Door"
      command_topic: "garadget/device_name/command"
      state_topic: "garadget/device_name/status"
      payload_open: "open"
      payload_close: "close"
      payload_stop: "stop"
      value_template: "{{ value_json.status }}"
  sensor:
    - name: "Garage Door Since"
      state_topic: "garadget/device_name/status"
      value_template: '{{ value_json.time }}'

    - name: "Large Garage Door Brightness"
      state_topic: "garadget/device_name/status"
      unit_of_measurement: '%'
      value_template: '{{ value_json.bright }}'

```

将 device_name 替换为配置 Garadget 时提供的设备名称。
