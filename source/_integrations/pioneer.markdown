---
description: 将 Pioneer 网络接收机集成到 Home Assistant 的说明。
ha_release: 0.19
ha_domain: pioneer
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Pioneer** {% term integration %} 集成允许你控制 Pioneer 网络接收机。不过，较新的 Pioneer 型号请改用 [Onkyo](/home-assistant/integrations/onkyo) 平台。

要将 Pioneer 接收机添加到你的安装中，请在你的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: pioneer
    host: 192.168.0.10
```

{% configuration %}
host:
  description: Pioneer 设备的 IP 地址，例如 `192.168.0.10`。
  required: true
  type: string
name:
  description: 你想给接收机起的名称。
  required: false
  default: Pioneer AVR
  type: string
port:
  description: Pioneer 设备监听的端口，例如 `23` 或 `8102`。
  required: false
  default: 23
  type: integer
timeout:
  description: 连接、写入和读取等阻塞操作的等待秒数（浮点数）。
  required: false
  type: float
sources:
  description: 从来源友好名称到来源代码的映射列表（例如 `TV:'05'`）。有效的来源代码取决于接收机（一些已知的代码可在下方找到）。代码必须定义为字符串（用单引号或双引号括起来），以免 `05` 被隐式转换为 `5`，那样就不是有效的来源代码了。
  required: false
  default: 空列表（即无法选择来源）
  type: list
{% endconfiguration %}

注意：

- 一些 Pioneer AVR 使用默认端口 23，据报道也有一些使用 8102。根据型号，你也许可以通过接收机的 HTTP 界面配置端口设置，例如 `http://192.168.0.10/1000/port_number.asp`。对于可以监听多个端口的型号，你可以考虑保留默认端口供硬编码的工具使用，并为 Home Assistant 这类可配置的工具开放另一个端口。
- `timeout` 是套接字级别的选项，只有在你清楚自己在做什么时才应配置它。

### 来源代码

在以下各行中，你可以找到每种接收机型号的一些 `sources` 列表示例。这里我们使用遥控器上显示的来源名称作为每个代码的键。不过这些仅用于显示，因此你可以重命名输入以更好地匹配你的设置（例如，将 `HDMI: '19'` 改为 `Kodi: '19'`。

代码必须定义为字符串（用单引号或双引号括起来），以免 `05` 被隐式转换为 `5`，那样就不是有效的来源代码了。

#### VSX-930

```yaml
sources:
  'BD': '25'
  'DVD': '04'
  'SAT': '06'
  'HDMI3': '21'
  'HDMI4': '22'
  'HDMI5': '23'
  'HDMI6 - MHL': '24'
  'Ipod/USB': '17'
  'BT': '33'
  'Tuner': '02'
  'TV': '05'
  'CD': '01'
  'Internet Radio': '38'
  'Media Server': '44'
  'Favourites': '45'
  'Spotify': '53'
```

请注意，还有一些其他功能可用，但从该集成中使用可能并不相关。非详尽列表如下：
```yaml
sources:
#  Correspond to the HDMI button on the remote, which loops over `HDMI3`, `HDMI4`, `HDMI5` and `HDMI6 - MHL`
  'HDMI': '31' 
# Correspond to the NET button the remote, which loops over `Internet Radio`, `Media Server`, `Favourites` and `Spotify`
  'NET': '26'
```

#### VSX-921

```yaml
sources:
  'PHONO': '00'
  'CD': '01'
  'CD-R/TAPE': '03'
  'DVD': '04'
  'TV/SAT': '05'
  'VIDEO 1(VIDEO)': '10'
  'VIDEO 2': '14'
  'DVR/BDR': '15'
  'iPod/USB': '17'
  'HDMI1': '19'
  'HDMI2': '20'
  'HDMI3': '21'
  'HDMI4': '22'
  'HDMI5': '23'
  'HDMI6': '24'
  'BD': '25'
  'HOME MEDIA GALLERY(Internet Radio)': '26'
```

#### VSX-822-K

```yaml
sources:
  'CD': '01'
  'Tuner': '02'
  'DVD': '04'
  'TV': '05'
  'Sat/Cbl': '06'
  'Video': '10'
  'DVR/BDR': '15'
  'iPod/USB': '17'
  'BD': '25'
  'Adapter': '33'
  'Netradio': '38'
  'Pandora': '41'
  'Media Server': '44'
  'Favorites': '45'
  'Game': '49'
```

#### VSX-824

```yaml
port: 8102
sources:
  'CD': '01'
  'Tuner': '02'
  'DVD': '04'
  'TV': '05'
  'Sat/Cbl': '06'
  'Video': '10'
  'DVR/BDR': '15'
  'iPod/USB': '17'
  'HDMI': '19'
  'BD': '25'
  'Adapter': '33'
  'Netradio': '38'
  'Media Server': '44'
  'Favorites': '45'
  'MHL': '48'
  'Game': '49'
```

#### VSX-528

```yaml
port: 8102
sources:
  'CD': '01'
  'Tuner': '02'
  'DVD': '04'
  'TV': '05'
  'Sat/Cbl': '06'
  'DVR/BDR': '15'
  'iPod/USB': '17'
  'HDMI/MHL': '48'
  'BD': '25'
  'Adapter': '33'
  'Netradio': '38'
  'Media Server': '44'
  'Favorites': '45'
  'Game': '49'
```

#### VSX-1021

```yaml
port: 8102
sources:
  'Phono': '00'
  'CD': '01'
  'Tuner': '02'
  'CD-R/Tape': '03'
  'DVD': '04'
  'TV/Sat': '05'
  'Video 1': '10'
  'Multi Channel In': '12'
  'Video 2': '14'
  'DVR/BDR': '15'
  'iPod/USB': '17'
  'XM Radio': '18'
  'HDMI 1': '19'
  'HDMI 2': '20'
  'HDMI 3': '21'
  'HDMI 4': '22'
  'HDMI 5': '23'
  'Blu-Ray': '25'
  'Home Media Gallery (Internet Radio)': '26'
  'Sirius': '27'
  'Adapter Port': '33'
```
