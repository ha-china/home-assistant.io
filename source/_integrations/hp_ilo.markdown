---
description: 如何在 Home Assistant 中集成 HP ILO（Integrated Lights-Out）传感器。
ha_release: 0.27
ha_domain: hp_ilo
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**HP Integrated Lights-Out** {% term integration %} 允许你对服务器的 HP ILO（Integrated Lights-Out）传感器进行 API 调用，并在 Home Assistant 传感器中使用这些数据。

如果 ILO 或指定的 jsonpath 查询只返回单个值（例如温度或状态），该值将被放入状态（state）字段。如果返回的是数据结构，则会被放置在 `ilo_data` 属性中。

关于这些传感器可以获取哪些数据的更多细节，请参阅 [python-hpilo 文档](https://seveas.github.io/python-hpilo/)。

<p class='img'>
  <img src='/home-assistant/images/screenshots/hp_ilo.png' />
</p>

## 配置

要在你的安装中使用此集成，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: hp_ilo
    host: IP_ADDRESS or HOSTNAME
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    monitored_variables:
      - name: SENSOR NAME
        sensor_type: SENSOR TYPE
```

{% configuration %}
host:
  description: 可以访问 ILO 的主机名或 IP 地址。
  required: true
  type: string
port:
  description: 可以访问 ILO 的端口。
  required: false
  default: 443
  type: string
username:
  description: 用于连接 ILO 的用户名。
  required: true
  type: string
password:
  description: 用于连接 ILO 的密码。
  required: true
  type: string
monitored_variables:
  description: 从 ILO 数据创建的传感器。
  required: false
  default: 默认为空列表（不创建任何传感器）。
  type: list
  keys:
    name:
      description: 传感器名称。
      required: true
      type: string
    sensor_type:
      description: 传感器类型，必须是下面指定的有效传感器类型之一。
      required: true
      type: string
    unit_of_measurement:
      description: 传感器的测量单位。
      required: false
      type: string
    value_template:
      description: 如果在此处指定 Jinja2 模板，创建的传感器将输出模板的结果。可以使用 `ilo_data` 变量引用 ILO 的响应。
      required: false
      type: template
{% endconfiguration %}

有效的 sensor_types：
- **server_name**：获取此 iLO 所管理服务器的名称。
- **server_fqdn**：获取此 iLO 所管理服务器的 fqdn。
- **server_host_data**：获取描述主机的 SMBIOS 记录。
- **server_oa_info**：获取所在机箱的 Onboard Administrator 的信息。
- **server_power_status**：服务器是否已开机。
- **server_power_readings**：获取当前、最小、最大和平均功率读数。
- **server_power_on_time**：服务器开机了多少分钟（不会重置的计数器，类似于使用小时数）。
- **server_asset_tag**：获取服务器的资产标签。
- **server_uid_status**：获取 UID 指示灯的状态。
- **server_health**：获取服务器健康信息。
- **network_settings**：获取 iLO 网络设置。

## 示例

要在 HP Microserver Gen8 上获取两个传感器，分别报告 CPU 风扇转速和环境进气温度，以及 `server_health` 的完整数据，你可以在 {% term "`configuration.yaml`" %} 文件中使用以下配置

```yaml
sensor:
  - platform: hp_ilo
    host: IP_ADDRESS or HOSTNAME
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    monitored_variables:
      - name: CPU fanspeed
        sensor_type: server_health
        unit_of_measurement: "%"
        value_template: '{{ ilo_data.fans["Fan 1"].speed[0] }}'
      - name: Inlet temperature
        sensor_type: server_health
        unit_of_measurement: "°C"
        value_template: '{{ ilo_data.temperature["01-Inlet Ambient"].currentreading[0] }}'
      - name: Server Health
        sensor_type: server_health
        value_template: '{{ ilo_data.health_at_a_glance }}'
```

<p class='img'>
  <img src='/home-assistant/images/screenshots/hp_ilo_sensors.png' />
</p>

## 硬件细节

{% note %}
并非所有硬件都支持所有值。
{% endnote %}

### HP Microserver Gen8

在此硬件上，你应避免将以下 sensor_types 用作 `monitored_variables:`，以防止出错。

- `server_oa_info`
- `server_power_readings`
- `server_power_on_time`
