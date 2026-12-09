---
description: 关于如何在 Home Assistant 中集成命令行工具的说明。
ha_release: 0.12
ha_domain: command_line
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Command line** {% term integration %} 集成提供通过执行特定命令来获取数据或控制设备的功能。

这是一个仅支持 YAML 的集成，因此您需要在 {% term "`configuration.yaml`" %} 文件中进行设置。添加或修改其配置后，请重启 Home Assistant 以应用更改。集成加载后，您可以使用 [`command_line.reload`](/home-assistant/actions/command_line.reload/) 动作来加载之后对实体的更改，而无需重启。

{% tip %}
强烈建议将命令用单引号 `'` 括起来，因为这可以确保所有字符都能在命令中使用，并降低意外转义的风险。要在单引号括起的命令中包含单引号，请将其写成两个：`''`。
{% endtip %}

{% configuration %}
command_line:
  description: command_line 集成所使用的平台。
  required: true
  type: list
  keys:
    binary_sensor:
      description: 二进制传感器平台。
      required: false
      type: map
      keys:
        command:
          description: 获取值时要执行的动作。
          required: true
          type: template
        command_timeout:
          description: 定义命令超时的秒数。
          required: false
          type: integer
          default: 15
        device_class:
          description: 设置[设备类别](/home-assistant/integrations/binary_sensor/#device-class)，改变前端显示的设备状态和图标。
          required: false
          type: string
        json_attributes:
          description: 定义一个键列表，用于从 JSON 字典结果中提取值，并将其设置为二进制传感器的属性。
          required: false
          type: [string, list]
        json_attributes_path:
          description: 一个 [JSONPath](https://goessner.net/articles/JsonPath/)，指向 JSON 内容中 `json_attributes` 的位置。
          required: false
          type: string
        name:
          description: 允许您覆盖设备的名称。
          required: false
          type: string
          default: "Binary Command Sensor"
        icon:
          description: 为实体的图标定义一个模板。
          required: false
          type: template
        payload_on:
          description: 表示启用状态的负载。
          required: false
          type: string
          default: 'ON'
        unique_id:
          description: 唯一标识此二进制传感器的 ID。将其设置为唯一值，以便通过 UI 进行自定义。
          required: false
          type: string
        payload_off:
          description: 表示禁用状态的负载。
          required: false
          type: string
          default: 'OFF'
        value_template:
          description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)，用于从负载中提取值。
          required: false
          type: string
        availability:
          description: 定义一个模板，用于获取实体的 `available` 状态。如果模板渲染失败或返回 `True`、`"1"`、`"true"`、`"yes"`、`"on"`、`"enable"` 或非零数字，则实体为 `available`。如果模板返回任何其他值，则实体为 `unavailable`。如果未配置，实体将始终为 `available`。请注意，字符串比较不区分大小写；`"TrUe"` 和 `"yEs"` 都是允许的。
          required: false
          type: template
          default: true
        scan_interval:
          description: 定义每次更新之间的时间（秒）。
          required: false
          type: integer
          default: 30
    cover:
      description: 卷帘（cover）平台。
      required: false
      type: map
      keys:
        command_close:
          description: 关闭卷帘的动作。
          required: false
          default: true
          type: string
        command_open:
          description: 打开卷帘的命令。
          required: false
          default: true
          type: string
        command_state:
          description: 如果提供，它将作为一个在后台运行的传感器，更新卷帘的状态。如果命令返回 `0`，表示卷帘完全关闭，而 100 表示卷帘完全打开。
          required: false
          type: string
        command_stop:
          description: 停止卷帘的动作。
          required: false
          default: true
          type: string
        command_timeout:
          description: 定义命令超时的秒数。
          required: false
          type: integer
          default: 15
        device_class:
          description: 设置[设备类别](/home-assistant/integrations/cover/#device-class)，改变前端显示的设备状态和图标。
          required: false
          type: string
        name:
          description: 用于在前端显示卷帘的名称。
          required: true
          type: string
        icon:
          description: 为实体的图标定义一个模板。
          required: false
          type: template          
        unique_id:
          description: 唯一标识此卷帘的 ID。将其设置为唯一值，以便通过 UI 进行自定义。
          required: false
          type: string
        value_template:
          description: 如果指定，`command_state` 将忽略命令的结果代码，而模板的求值结果将指示卷帘的位置。例如，如果您的 `command_state` 返回字符串 "open"，使用上面示例配置中的 `value_template` 可以将其转换为有效状态 `100`。
          required: false
          type: template
        availability:
          description: 定义一个模板，用于获取实体的 `available` 状态。如果模板渲染失败或返回 `True`、`"1"`、`"true"`、`"yes"`、`"on"`、`"enable"` 或非零数字，则实体为 `available`。如果模板返回任何其他值，则实体为 `unavailable`。如果未配置，实体将始终为 `available`。请注意，字符串比较不区分大小写；`"TrUe"` 和 `"yEs"` 都是允许的。
          required: false
          type: template
          default: true
        scan_interval:
          description: 定义每次更新之间的时间（秒）。
          required: false
          type: integer
          default: 15
    notify:
      description: 通知（notify）平台。
      required: false
      type: map
      keys:
        name:
          description: 设置可选参数 `name` 可以创建多个通知器。通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
          required: false
          default: notify
          type: string
        command:
          description: 要执行的动作。
          required: true
          type: template
        command_timeout:
          description: 定义命令超时的秒数。
          required: false
          type: integer
          default: 15
    sensor:
      description: 传感器平台。
      required: false
      type: map
      keys:
        command:
          description: 获取值时要执行的动作。
          required: true
          type: template
        command_timeout:
          description: 定义命令超时的秒数
          required: false
          type: integer
          default: 15
        json_attributes:
          description: 定义一个键列表，用于从 JSON 字典结果中提取值，并将其设置为传感器属性。
          required: false
          type: [string, list]
        json_attributes_path:
          description: 一个 [JSONPath](https://goessner.net/articles/JsonPath/)，指向 JSON 内容中 `json_attributes` 的位置。
          required: false
          type: string
        name:
          description: 命令传感器的名称。
          required: false
          type: string
          default: "Command Sensor"
        icon:
          description: 为实体的图标定义一个模板。
          required: false
          type: template
        unique_id:
          description: 唯一标识此传感器的 ID。将其设置为唯一值，以便通过 UI 进行自定义。
          required: false
          type: string
        unit_of_measurement:
          description: 定义传感器的测量单位（如有）。设置 `device_class` 时，单位必须是[该设备类别所列单位](/home-assistant/integrations/sensor/#list-of-available-device-classes)之一。
          required: false
          type: string
        value_template:
          description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)，用于从负载中提取值。"
          required: false
          type: string
        availability:
          description: 定义一个模板，用于获取实体的 `available` 状态。如果模板渲染失败或返回 `True`、`"1"`、`"true"`、`"yes"`、`"on"`、`"enable"` 或非零数字，则实体为 `available`。如果模板返回任何其他值，则实体为 `unavailable`。如果未配置，实体将始终为 `available`。请注意，字符串比较不区分大小写；`"TrUe"` 和 `"yEs"` 都是允许的。
          required: false
          type: template
          default: true
        device_class:
          description: 设置[设备类别](/home-assistant/integrations/sensor/#device-class)，改变 UI 上显示的设备状态和图标。它不会设置 `unit_of_measurement`。
          required: false
          type: device_class
          default: None
        state_class:
          description: "传感器的 [state_class](/home-assistant/integrations/sensor/#state-class)。"
          required: false
          type: string
          default: None
        scan_interval:
          description: 定义每次更新之间的时间（秒）。
          required: false
          type: integer
          default: 30
    switch:
      description: 开关平台。
      required: false
      type: map
      keys:
        command_on:
          description: 打开开关时要运行的 shell 命令。如果省略，打开开关不会执行任何操作。
          required: false
          default: true
          type: string
        command_off:
          description: 关闭开关时要运行的 shell 命令。如果省略，关闭开关不会执行任何操作。
          required: false
          default: true
          type: string
        command_state:
          description: "如果提供，将运行此命令。返回结果代码 `0` 表示开关处于打开状态。"
          required: false
          type: string
        command_timeout:
          description: 定义命令超时的秒数。
          required: false
          type: integer
          default: 15
        name:
          description: 用于在前端显示开关的名称。
          required: true
          type: string
        icon:
          description: 为实体的图标定义一个模板。
          required: false
          type: template
        unique_id:
          description: 唯一标识此开关的 ID。将其设置为唯一值，以便通过 UI 进行自定义。
          required: false
          type: string
        value_template:
          description: "如果指定，`command_state` 将忽略命令的结果代码，而模板求值为 `true` 将表示开关处于打开状态。"
          required: false
          type: string
        availability:
          description: 定义一个模板，用于获取实体的 `available` 状态。如果模板渲染失败或返回 `True`、`"1"`、`"true"`、`"yes"`、`"on"`、`"enable"` 或非零数字，则实体为 `available`。如果模板返回任何其他值，则实体为 `unavailable`。如果未配置，实体将始终为 `available`。请注意，字符串比较不区分大小写；`"TrUe"` 和 `"yEs"` 都是允许的。
          required: false
          type: template
          default: true
        scan_interval:
          description: 定义每次更新之间的时间（秒）。
          required: false
          type: integer
          default: 30
{% endconfiguration %}

{% note %}
对于传感器，虽然 `value_template` 是可选的，但如果因为输出是 JSON 而设置了 `json_attributes`，建议在 `value_template` 字段中提供一个模板来为传感器提供状态，否则状态将始终为 `unknown`。请参见下面的[示例](#usage-of-json-attributes-in-command-output)。
{% endnote %}

## 故障排除

由于 **Command line** {% term integration %} 是一个仅支持 YAML 的集成，开启扩展日志记录需要在 {% term "`configuration.yaml`" %} 文件中设置日志信息。

在配置中输入此示例会将默认日志级别设置为 info，并将 `command_line` 设置为 debug。完成后，重启 Home Assistant 以启用。

```yaml
# Set logging
logger:
  default: info
  logs:
    homeassistant.components.command_line: debug
```

{% note %}

虽然 `command` 接受模板，但只有参数可以由模板生成。使用模板时，命令将在更安全的环境中运行，该环境不允许任何 shell 辅助功能，例如自动展开主目录字符（`~`）、使用管道符号（`|`）运行多个命令，或重定向输出的操作符（如 `>` 和 `>>`）。只有第一个空格之后的内容可以由模板生成。这意味着命令名称本身不能由模板生成，而必须直接提供。

{% endnote %}

{% include integrations/using_templates.md %}

## 二进制传感器

要在您的安装中使用 Command 二进制传感器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
command_line:
  - binary_sensor:
      command: "cat /proc/sys/net/ipv4/ip_forward"
      payload_on: "1"
      payload_off: "0"
  - binary_sensor:
      command: "echo 1"
      payload_on: "1"
      payload_off: "0"
```

## 卷帘（Cover）

`command_line` 卷帘平台在卷帘上移、下移和停止时执行特定命令。它允许任何人将任何可以通过命令行控制的卷帘集成到 Home Assistant 中。

要在您的安装中启用命令行卷帘，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
command_line:
  - cover:
      command_open: move_command up garage
      command_close: move_command down garage
      command_stop: move_command stop garage
      name: Garage
```

## 通知（Notify）

`command_line` 平台允许您使用外部工具从 Home Assistant 发送通知。消息将作为 STDIN 传入。

要在您的安装中启用这些通知，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
command_line:
  - notify:
      command: "espeak -vmb/mb-us1"
```

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

## 传感器

要启用它，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 中：

```yaml
# Example configuration.yaml entry
command_line:
  - sensor:
      command: SENSOR_COMMAND
  - sensor:
      command: SENSOR_COMMAND_2
```

## 开关

`command_line` 开关平台在打开和关闭时执行特定命令。这很可能会成为我们最强大的平台之一，因为它允许任何人将任何可以通过命令行控制的开关集成到 Home Assistant 中，包括调用其他脚本！

要启用它，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 中：

```yaml
# Example configuration.yaml entry
command_line:
  - switch:
      name: Kitchen Light
      command_on: switch_command on kitchen
      command_off: switch_command off kitchen
```

{% note %}

关于 `cover` 和 `switch` 的 `name` 说明：
  
`friendly_name` 和 `object_id` 已被弃用，slug 化的 `name` 也将用作标识符。

请使用 `unique_id` 以便从 UI 更改名称，如有需要，可使用 slug 化的 `name` 作为标识符。

{% endnote %}

## 执行

`command` 在[配置目录](/home-assistant/docs/configuration/)中执行。

{% note %}

如果您使用的是 [Home Assistant Operating System](https://github.com/home-assistant/operating-system)，命令将在 `homeassistant` 容器上下文中执行。因此，如果您测试或调试脚本，最好在此容器的上下文中进行，以获得相同的运行时环境。

{% endnote %}

当退出代码为 `0` 时，命令的输出（stdout）将用作 `value`。如果命令返回非 `0` 退出代码或被 `command_timeout` 终止，结果只会记录到 Home Assistant 日志中，传感器的值不会更新。

## 二进制传感器平台示例

在本节中，您可以找到一些如何使用 command_line 传感器的实际示例。

### SickRage

检查 [SickRage](https://github.com/sickragetv/sickrage) 实例的状态。

```yaml
# Example configuration.yaml entry
command_line:
  - binary_sensor:
      command: 'netstat -na | grep "33322" | grep -q "LISTENING" > nul && (echo "Running") || (echo "Not running")'
      name: "sickragerunning"
      device_class: moving
      payload_on: "Running"
      payload_off: "Not running"
```

### 检查 RasPlex

检查 [RasPlex](https://github.com/RasPlex/RasPlex) 是否 `online`。

```yaml
command_line:
  - binary_sensor:
      command: 'ping -c 1 rasplex.local | grep "1 received" | wc -l'
      name: "is_rasplex_online"
      device_class: connectivity
      payload_on: 1
      payload_off: 0
```

另一种解决方案可能如下所示：

```yaml
command_line:
  - binary_sensor:
      name: Printer
      command: 'ping -W 1 -c 1 192.168.1.10 > /dev/null 2>&1 && echo success || echo fail'
      device_class: connectivity
      payload_on: "success"
      payload_off: "fail"
```

考虑使用 [ping 传感器](/home-assistant/integrations/ping#binary-sensor)作为上述示例的替代方案。

### 检查系统服务是否正在运行

正在运行的服务列在 `/etc/systemd/system` 中，可以使用 `systemctl` 命令进行检查：

```bash
$ systemctl is-active home-assistant@rock64.service
active
$ sudo service home-assistant@rock64.service stop
$ systemctl is-active home-assistant@rock64.service
inactive
```

二进制命令行传感器可以检查这一点：

```yaml
command_line:
  - binary_sensor:
      command: '/bin/systemctl is-active home-assistant@rock64.service'
      payload_on: "active"
      payload_off: "inactive"
```

### 在二进制传感器中使用 JSON 属性

如果命令返回 JSON，二进制传感器可以从其中一个键获取状态，并将其他键保留为属性。这里 `open` 设置状态，`battery` 和 `rssi` 成为属性：

```yaml
command_line:
  - binary_sensor:
      name: Door
      command: "cat /tmp/door.json"
      value_template: "{{ 'on' if value_json.open else 'off' }}"
      payload_on: "on"
      payload_off: "off"
      json_attributes:
        - battery
        - rssi
```

## 卷帘平台示例

```yaml
# Example configuration.yaml entry
command_line:
  - cover:
      name: Garage door
      command_open: move_command up garage
      command_close: move_command down garage
      command_stop: move_command stop garage
      command_state: state_command garage
      value_template: >
        {% if value == 'open' %}
        100
        {% elif value == 'closed' %}
        0
        {% endif %}
```

## 传感器平台示例

在本节中，您可以找到一些如何使用此传感器的实际示例。

### CPU 温度

借助 [`proc`](https://en.wikipedia.org/wiki/Procfs) 文件系统，可以获取系统的各种详细信息。这里我们关注 CPU 温度。将类似以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
command_line:
  - sensor:
      name: CPU Temperature
      command: "cat /sys/class/thermal/thermal_zone0/temp"
      # If errors occur, make sure configuration file is encoded as UTF-8
      unit_of_measurement: "°C"
      value_template: "{{ value | multiply(0.001) | round(1) }}"
```

### 上游 Home Assistant 版本的详细信息

您可以在前端（**工具** -> **关于**）中直接查看您正在运行的 Home Assistant 版本。Home Assistant 版本可在 [Python Package Index](https://pypi.python.org/pypi) 上获取，因此可以获取当前版本。

```yaml
command_line:
  - sensor:
      command: python3 -c "import requests; print(requests.get('https://pypi.python.org/pypi/homeassistant/json').json()['info']['version'])"
      name: HA release
```

### 从远程文本文件读取值

如果您拥有的设备将值存储在可通过 HTTP 访问的文本文件中，那么您可以使用与上一节相同的方法。我们直接获取传感器的值，而不是查看 JSON 响应。

```yaml
command_line:
  - sensor:
      command: python3 -c "import requests; print(requests.get('http://remote-host/sensor_data.txt').text)"
      name: File value
```

### 使用外部脚本

此示例与 [aREST 传感器](/home-assistant/integrations/arest#sensor)执行相同的操作，但使用外部 Python 脚本。它应该能让您了解如何与公开 RESTful API 的设备进行交互。

用于获取值的单行脚本如下所示。当然，可以直接在 {% term "`configuration.yaml`" %} 文件中使用它，但需要特别注意引号。

```bash
python3 -c "import requests; print(requests.get('http://10.0.0.48/analog/2').json()['return_value'])"
```

所使用的脚本（保存为 `arest-value.py`）如下例所示。

```python
#!/usr/bin/python3
from requests import get

response = get("http://10.0.0.48/analog/2")
print(response.json()["return_value"])
```

要使用该脚本，您需要在 {% term "`configuration.yaml`" %} 文件中添加类似以下的内容。

```yaml
# Example configuration.yaml entry
command_line:
  - sensor:
      name: Brightness
      command: "python3 /path/to/script/arest-value.py"
```

### 在 `command:` 中使用模板

`command` 配置变量支持[模板](/home-assistant/docs/templating/)。如果您想将特定传感器的状态作为参数包含到外部脚本中，可以使用此功能。

```yaml
# Example configuration.yaml entry
command_line:
  - sensor:
      name: Wind direction
      command: "sh /home/pi/.homeassistant/scripts/wind_direction.sh {{ states('sensor.wind_direction') }}"
      unit_of_measurement: "Direction"
```

### 在命令输出中使用 JSON 属性

此示例展示了如何使用 `value_json` 和 `json_attributes` 通过一个传感器获取多个值（其中额外的值作为属性）。

```yaml
# Example configuration.yaml entry
command_line:
  - sensor:
      name: JSON time
      json_attributes:
        - date
        - milliseconds_since_epoch
      command: "python3 /home/pi/.homeassistant/scripts/datetime.py"
      value_template: "{{ value_json.time }}"
```

[JSONPlaceholder](https://jsonplaceholder.typicode.com/) 提供用于测试的示例 JSON 数据。在下面的示例中，JSONPath 定位 JSON 文档中的属性。[JSONPath Online Evaluator](https://jsonpath.com/) 提供了一个测试 JSONPath 的工具。


```yaml
command_line:
  - sensor:
      name: JSON user
      command: python3 -c "import requests; print(requests.get('https://jsonplaceholder.typicode.com/users').text)"
      json_attributes_path: "$.[0].address"
      json_attributes:
        - street
        - suite
        - city
        - zipcode
      value_template: "{{ value_json[0].name }}"
```

## 开关平台示例

### 当状态改变时更改图标

此示例演示了如何使用模板在状态改变时更改图标。此图标引用其自身的状态。

```yaml
command_line:
  - switch:
      name: Driveway outside sensor
      command_on: >
        curl -X PUT -d '{"on":true}' "http://ip_address/api/sensors/27/config/"
      command_off: >
        curl -X PUT -d '{"on":false}' "http://ip_address/api/sensors/27/config/"
      command_state: curl http://ip_address/api/sensors/27/
      value_template: >
        {{value_json.config.on}}
      icon: >
        {% if value_json.config.on == true %} mdi:toggle-switch
        {% else %} mdi:toggle-switch-off
        {% endif %}
```

### aREST 设备

下面的示例与
[aREST 开关](/home-assistant/integrations/arest#switch)执行相同的操作。
使用命令行工具 [`curl`](https://curl.haxx.se/) 来切换可通过 REST 控制的引脚。

```yaml
# Example configuration.yaml entry
command_line:
  - switch:
      command_on: "/usr/bin/curl -X GET http://192.168.1.10/digital/4/1"
      command_off: "/usr/bin/curl -X GET http://192.168.1.10/digital/4/0"
      command_state: "/usr/bin/curl -X GET http://192.168.1.10/digital/4"
      value_template: '{{ value == "1" }}'
      name: Kitchen Lightswitch
```

在此示例中，UI 中会看到 `friendly_name` 为
"Kitchen Light"。但是，`identifier` 是 `arest_pin_four`，使得
`entity_id` 为 `switch.arest_pin_four`，这就是您在
[`automation`](/home-assistant/docs/automation/) 或 [API 调用](/home-assistant/developers/)中使用的名称。

### 关闭您的本地主机

此开关将关闭托管 Home Assistant 的系统。

{% warning %}
此开关将立即关闭您的主机，不会有任何确认。
{% endwarning %}

```yaml
# Example configuration.yaml entry
command_line:
  - switch:
      name: Home Assistant System Shutdown
      command_off: "/usr/sbin/poweroff"
```

### 控制您的 VLC 播放器

此开关将控制本地 VLC 媒体播放器
（[来源](https://community.home-assistant.io/t/106)）。

```yaml
# Example configuration.yaml entry
command_line:
  - switch:
      name: VLC
      command_on: "cvlc 1.mp3 vlc://quit &"
      command_off: "pkill vlc"
```

### 控制 Foscam 运动传感器

此开关将控制支持 CGI 命令的 Foscam 网络摄像头的运动传感器
（[来源](https://www.iltucci.com/blog/wp-content/uploads/2018/12/Foscam-IPCamera-CGI-User-Guide-V1.0.4.pdf)）。
此开关支持 statecmd，
用于检查运动检测的当前状态。

```yaml
# Example configuration.yaml entry
command_line:
  - switch:
      name: Foscam Motion
      command_on: 'curl -k "https://ipaddress:443/cgi-bin/CGIProxy.fcgi?cmd=setMotionDetectConfig&isEnable=1&usr=admin&pwd=password"'
      command_off: 'curl -k "https://ipaddress:443/cgi-bin/CGIProxy.fcgi?cmd=setMotionDetectConfig&isEnable=0&usr=admin&pwd=password"'
      command_state: 'curl -k --silent "https://ipaddress:443/cgi-bin/CGIProxy.fcgi?cmd=getMotionDetectConfig&usr=admin&pwd=password" | grep -oP "(?<=isEnable>).*?(?=</isEnable>)"'
      value_template: '{{ value == "1" }}'
```

- 将 admin 和 password 替换为具有 "Admin" 权限的 Foscam 用户
- 将 ipaddress 替换为您的 Foscam 的本地 IP 地址

{% include integrations/actions.md %}
