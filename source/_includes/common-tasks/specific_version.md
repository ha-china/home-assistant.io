### 运行特定版本

{% assign current_version = site.current_major_version | append: "." | append: site.current_minor_version | append: "." | append: site.current_patch_version  %}

{% if page.installation != "os" %}

要查看系统正在运行的版本，请前往 {% my info title="**Settings** > **About**" %}。

{% endif %}

您不必运行最新版本的 Home Assistant Core。您也可以运行特定版本。例如，某次更新可能会导致您使用的某个集成出现问题。此时，您可以继续使用之前的版本，直到修复版本发布。要回退到较早的版本，请参阅[降级到较早的版本](#downgrading-to-an-earlier-version)。

{% if page.installation == "os"%}

要安装特定版本的 Home Assistant Core，请按照以下步骤操作：

1. 前往 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}。
2. 搜索并选择 **安装更新** 动作。
3. 在 **目标** 下，选择 **添加目标**，并搜索 `Home Assistant Core`。然后，选择 **Home Assistant Core** 设备的 **更新** 实体。
4. 选择 **版本**，并输入您想要安装的版本。
   - 例如：`{{current_version}}`
5. 可选：要先为当前设置创建备份，请选择 **备份**，并将其开启。
6. 选择 **执行动作**。
   - 结果：Home Assistant 会安装该版本并重新启动。

您也可以使用命令行（CLI）。下面的示例展示了如何升级到 `{{current_version}}`。要了解如何在 Home Assistant 中开始使用命令行，请参阅 [SSH 应用设置说明](/home-assistant/common-tasks/os/#installing-and-using-the-ssh-app)。

```bash
ha core update --version {{current_version}} --backup
```

`--backup` 标志会先为您的当前设置创建一个备份。如果您以后需要回退，可以将其恢复。

{% elsif page.installation == "container" %}

下面的示例使用版本 `{{current_version}}`。请将其替换为您想要运行的版本。

```bash
docker pull {{ site.installation.container }}:{{current_version}}
```

**[然后，您需要使用新镜像重新创建容器。](/home-assistant/installation/linux#install-home-assistant-container)**

{% endif %}

#### 降级到较早的版本

要回退到较早的版本，请恢复备份。请使用您在运行该版本时创建的备份。有关步骤，请参阅[恢复备份](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。

您也可以在不使用备份的情况下安装较早的版本。但这不会撤销较新版本对您的数据所做的更改。例如，某次更新可能会将您的数据库转换为新的格式，也可能会转换某些集成的设置。较早的版本无法读取新格式。这样，您的历史记录将停止记录，某些集成也无法加载。

对于默认数据库，请使用同时包含 Home Assistant 设置和数据库的备份。如果您使用托管在外部服务器上的数据库，还应恢复在运行较早版本时创建的单独数据库备份。恢复这些备份会将其中包含的数据恢复到您创建备份时的时间点。之后对该数据的任何更改都将丢失。

{% if page.installation == "os" %}

恢复备份还会恢复您当时运行的 Home Assistant 版本。当您从备份中恢复 Home Assistant 设置时，就会发生这种情况。

{% elsif page.installation == "container" %}

恢复备份不会更改您容器的版本。首先，使用较早版本的镜像重新创建容器。然后，恢复备份。在恢复备份之前，Home Assistant 可能会显示错误，因为您的数据仍处于较新的格式。

{% endif %}
