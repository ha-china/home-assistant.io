---
description: 将 Sony PlayStation 4 集成到 Home Assistant 的说明。
ha_release: 0.89
ha_domain: ps4
---

**Sony PlayStation 4** {% term integration %} 集成允许您控制
[Sony PlayStation 4 主机](https://www.playstation.com/ps4/)。

## 要求

- Android 或 iOS 设备
- 在设备上安装适用于 [Android](https://play.google.com/store/apps/details?id=com.playstation.mobile2ndscreen) 或 [iOS](https://apps.apple.com/app/id1201372796) 的 PS4 Second Screen 应用。

## 设置

1. 下载 Second Screen 应用，并确保您能够正常找到并控制您的 PlayStation 4。

{% important %}
在继续之前，请阅读下方的“授予端口访问权限”部分。
{% endimportant %}

1. 前往 `Settings -> Integrations`，并按下右下角的加号按钮。从集成列表中选择 `PlayStation 4`。

2. 按照显示的说明生成用户凭据。当出现一个包含多个字段的表单时，即表示此步骤已完成。

3. 在 PS4 上，前往 Settings / Mobile App Connection Settings / Add Device，将会显示一个 PIN 码。

4. 使用上一步中的 PIN 码填写字段，将 Home Assistant 与您的 PlayStation 4 配对。

- **注意：** 要找到您所在的正确区域，请参阅[区域](#regions)部分

## 授予端口访问权限

PlayStation 4 集成在配置期间需要使用特权端口才能正常工作，具体为 UDP 端口 987 和 TCP 端口 997。根据您的 Home Assistant 实例所运行的操作系统，您可能需要手动允许使用特权端口。

{% warning %}
不要为了实现此目的而以 <b>root</b> 身份或使用 <b>root/sudo 权限</b>运行您的 <b>Home Assistant Core</b> 实例本身。这会给您的主机系统带来安全风险。
{% endwarning %}

执行此操作的方法多种多样，取决于运行 Home Assistant 的操作系统。具体来说，运行 Home Assistant 实例的 *Python 解释器*需要能够访问上述端口。

### Docker

使用 Docker 运行 Home Assistant 时，请确保 PS4 能够发现 Home Assistant 容器。这可以通过确保 Home Assistant 容器使用 `host` 网络驱动来实现（在创建容器时传入 `--net=host`，或者在使用 `docker-compose` 时在 compose 文件中添加 `network_mode: "host"`）。

## 配置

{% note %}
PlayStation 4 集成不使用 `configuration.yaml` 中的条目。您必须通过 `Integrations` 来配置此集成。
{% endnote %}

## 区域

在 PlayStation Store 数据库中，某些游戏会根据您所在的[区域](https://www.playstation.com/country-selector/index.html)拥有不同的 SKU。您必须在设置过程中选择您所在的特定区域，才能正确获取此类游戏的封面图片。如果找不到正确的游戏，该集成将尝试在其他数据库中搜索。

{% important %}
以下区域没有数据库，集成无法使用：
中国、菲律宾、塞尔维亚、越南。
{% endimportant %}

## 媒体数据

PlayStation 4 集成将从您所在区域的 [PlayStation Store](https://store.playstation.com) 数据库中获取当前正在运行的游戏或应用的相关信息。
  
有时，该集成可能完全无法获取数据，或者获取到错误的数据。为解决此问题，该集成允许通过任何文本编辑器进行手动编辑。
  
### 格式

当集成从 PlayStation Store 获取数据时，它会将数据存储在一个名为 `.ps4-games.json` 的 JSON 文件中，该文件与您的 {% term "`configuration.yaml`" %} 文件位于同一目录。文件的第一行是 `{`，最后一行是 `}`。在这些行之间，会有针对集成找到的每个游戏或应用的缩进条目。请参阅以下示例和表格：
  
```json
{
    "CUSA00129": {
        "locked": true,
        "media_content_type": "app",
        "media_image_url": "http://localhost:8123/local/image.jpg",
        "media_title": "Some App"
    },
    "CUSA00123": {
        "locked": false,
        "media_content_type": "game",
        "media_image_url": "https://somerandomurl.com/image.jpg",
        "media_title": "Some Game"
    }
}
```

| 字段                 | 值      | 描述                         |
| -------------------- | ------- | ---------------------------- |
| `locked`             | boolean | 必须为 `true` 或 `false`     |
| `media_content_type` | string  | 必须为 `game` 或 `app`       |
| `media_image_url`    | string  | 任何有效的图片 URL           |
| `media_title`        | string  | 游戏或应用的标题             |

示例中的数据显示了 2 个条目。

每个条目都以该游戏的 SKU ID 开头，例如 `CUSA00000`，并且会有一个名为 `locked` 的字段，其关联值为 `true` 或 `false`。每个条目的默认值为 `false`。如果 `locked` 为 `true`，集成将不会覆盖与该游戏或应用相关的数据。

`media_image_url` 的值可以是任何有效的 URL。这包括您的 Home Assistant 实例的 `local directory`。示例中的第一个条目指向位于 `config/www/` 目录中名为 `image.jpg` 的文件。
  
### 使用文本编辑器编辑

{% warning %}
在继续之前，请备份您的 `.ps4-games.json` 文件副本。如果格式存在错误，您的文件可能会被删除。
{% endwarning %}

要进行编辑，只需在文本编辑器中打开该文件，找到您想要编辑的游戏或应用，编辑您希望更改的值，然后保存文件。更改将在您下次在主机上玩该游戏或应用时显示。

{% include integrations/actions.md %}

## 切换游戏和应用

要打开另一个游戏或应用并关闭当前正在运行的一个，请使用 `media_player.select_source` 动作。该游戏或应用必须位于实体的源列表中。当您在主机上正常打开游戏时，游戏会自动添加。

您可以按标题或 SKU ID（例如 `CUSA00123`）选择源。使用 SKU ID 是最可靠的方式。

## 故障排除

### 封面图片问题
如果您在 PS4 上运行的游戏/标题没有显示封面或显示了错误的封面，请在[这里](https://github.com/ktnrg45/pyps4-2ndscreen/issues)提交 issue。

请务必包含以下信息：
- 您所在的国家/地区

以及您的 PS4 实体状态中以下属性的确切值：
- media_title
- media_content_id

## 高级用法

### 端口

此集成在运行时使用 UDP 端口 1987 作为源端口。在配置期间，源端口为 UDP 端口 1988。这些端口分配可用于配置防火墙规则。

如果这些端口无法使用，端口将回退到随机端口。
