---
description: 将 Radio Browser 集成到 Home Assistant 的说明。
ha_release: 2022.3
ha_domain: radio_browser
---

**Radio Browser** {% term integration %} 将来自 [Radio Browser](https://www.radio-browser.info) 的全球互联网电台目录引入 Home Assistant。它将 Radio Browser 添加为媒体源，因此您可以浏览数千个电台，并在您的媒体播放器上播放，例如厨房里的音箱或客厅里的 Cast 设备。

无需账户，也无需设置 API 密钥。该目录是免费且由社区维护的。

## 前提条件

要在**本地电台**下查看您附近的电台，请在 Home Assistant 的 {% my general title="**设置** > **系统** > **常规**" %} 中设置您的家庭位置。浏览其他所有类别则无需此设置。

{% include integrations/config_flow.md %}

During onboarding, Home Assistant sets up this integration for you.
There is nothing to configure. The Radio Browser integration has no options, and you can add it only once.

## 支持的功能

Radio Browser 不会添加任何 {% term entities %}。相反，它添加了一个媒体源，您可以从媒体浏览器和**播放媒体**动作中浏览它。

要收听某个电台，请前往**媒体** > **Radio Browser**，然后选择一个电台并选择要发送到的播放器：

![Starting the Radio Browser](/home-assistant/images/integrations/radio_browser/radio_browser.png)

打开 Radio Browser 后，您可以通过多种方式查找电台：

- **热门**：整个目录中收听人数最多的电台。
- **按类别**：按流派和主题标签分组的电台，例如新闻、爵士或古典。
- **按语言**：按广播语言分组的电台。
- **本地电台**：在您的 Home Assistant 位置附近广播的电台。
- **国家列表**：按国家分组的电台。

## 示例

您还可以通过自动化（automation）或脚本启动电台。最简单的方法是在 UI 中创建自动化：添加**播放媒体**动作，浏览 Radio Browser 目录，然后选择一个电台。电台标识符会自动为您填写。例如，这可以让您每天早上在厨房音箱上启动您最喜欢的电台。

如果您更喜欢用 YAML 编写自动化，则需要该电台的 UUID。查找方法如下：

1. 打开 [Radio Browser 网站](https://www.radio-browser.info)。
2. 搜索您想要的电台。
3. 选择该电台以打开其详情页面。UUID 会显示在该页面上，也是该电台 URL 的一部分。

然后在 `media_content_id` 中使用该 UUID：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.YOUR_MEDIA_PLAYER
data:
  media_content_id: >-
    media-source://radio_browser/963ccae5-0601-11e8-ae97-52543be04c81
  media_content_type: audio/mpeg
```

更多选项请参阅[媒体播放器](/home-assistant/integrations/media_player/)文档。

## 数据更新

Radio Browser 不会在后台轮询。每次浏览时，电台目录都会从 Radio Browser 服务实时获取，因此您始终能看到最新的列表。

## 已知限制

- 该目录由其社区维护，任何人都可以添加电台。有些电台的流媒体已过期、Logo 错误，或已完全停止广播。Home Assistant 会排除 Radio Browser 标记为损坏的电台，修正电台数据中的已知错误，并且对于重复列出的电台只显示一次。
- 无法确定流类型的电台不会显示，因为 Home Assistant 无法告知媒体播放器如何播放它们。此外，并非每个媒体播放器都支持每种流格式，因此在一个播放器上可以播放的电台在另一个播放器上可能无法播放。
- **本地电台**仅显示距离您的家庭位置 100 公里以内、位于 Home Assistant 中所设置国家/地区、且在目录中具有位置信息的电台。许多电台没有位置信息，因此它们只会显示在其所属国家/地区下。
- **热门**显示收听人数最多的 250 个电台，**按类别**显示使用最多的 100 个标签，搜索最多返回 100 个电台，按收听人数从多到少排序。
- Radio Browser 是一项在线服务。没有互联网连接时，您无法浏览或播放其电台。

## 故障排除

### 设置期间无法连接

如果您在设置期间看到“无法连接”错误，说明 Home Assistant 无法访问 Radio Browser 服务。请检查 Home Assistant 是否有可用的互联网连接，然后重试。Radio Browser 运行在社区服务器上，因此可能会暂时宕机。如果是这样，请稍后重试。

### 某个电台无法播放

电台的流可能已宕机，或者其格式不受您的媒体播放器支持。请尝试在另一个媒体播放器上播放该电台。许多电台会以不同的格式或音质被多次列出，因此按名称搜索该电台也可能会找到一个可以播放的版本。

### 本地电台为空

**本地电台**需要您的家庭位置和国家/地区。请在 {% my general title="**设置** > **系统** > **常规**" %} 中进行设置。如果仍然为空，则说明目录中没有位置在您家庭位置 100 公里以内的电台；您仍然可以在**国家列表**下找到它们。

### 电台详情有误

电台数据来自 Radio Browser，而 Radio Browser 无法编辑电台。针对错误流、Logo 或名称的修正信息会收集在本集成所使用的 [python-radios](https://github.com/frenck/python-radios) 库中；请参阅其[贡献指南](https://github.com/frenck/python-radios/blob/main/.github/CONTRIBUTING.md#correcting-station-data)以提交修正建议。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
