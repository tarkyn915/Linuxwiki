# Fcitx5 输入法

## 雾凇拼音（rime-ice）

|  | KDE | GNOME |
| --- | --- | --- |
| 输入法框架 | Fcitx5 | IBus |
| 安装 | `fcitx5-im fcitx5-rime` | `ibus-rime` |
| Rime 配置目录 | `~/.local/share/fcitx5/rime/` | `~/.config/ibus/rime/` |

### 安装 Fcitx5 和 rime（KDE）

```bash
sudo pacman -S fcitx5-im fcitx5-rime
```

- Wayland：系统设置 → 键盘 → 虚拟键盘，选 Fcitx 5；并在 `~/.config/environment.d/im.conf` 里设 `XMODIFIERS=@im=fcitx`
- X11：设 `GTK_IM_MODULE=fcitx`、`QT_IM_MODULE=fcitx`、`XMODIFIERS=@im=fcitx`

### 安装 ibus-rime（GNOME）

```bash
sudo pacman -S ibus-rime
```

设置 → 键盘 → 输入源 → 添加 → 汉语 → Rime

### 安装雾凇拼音

AUR 包名是 `rime-ice-git`：

```bash
paru -S rime-ice-git
yay -S rime-ice-git
```

### 配置雾凇拼音

先在 fcitx5 中添加 rime，然后创建配置文件 `default.custom.yaml`

- Fcitx5 为 `$HOME/.local/share/fcitx5/rime/default.custom.yaml`
- IBus 为 `$HOME/.config/ibus/rime/default.custom.yaml`

```yaml
patch:
  # 仅使用「雾凇拼音」的默认配置，配置此行即可
  __include: rime_ice_suggestion:/
  __patch:
    key_binder/bindings/+:
      # 开启逗号句号翻页
      - { when: paging, accept: comma, send: Page_Up }
      - { when: has_menu, accept: period, send: Page_Down }
```

`__include` 依赖 AUR 包装的预设文件，用 full.zip 手动安装则不需要这个文件

改完要重新部署：Fcitx5 点托盘 Rime 图标里的“部署”，GNOME 注销后重新登录

### 主题配置（仅 Fcitx5）

[fcitx5-mellow-themes](https://github.com/sanweiya/fcitx5-mellow-themes)

```bash
git clone https://github.com/sanweiya/fcitx5-mellow-themes.git
cd fcitx5-mellow-themes
mkdir -p ~/.local/share/fcitx5/themes && cp -r mellow/mellow-* ~/.local/share/fcitx5/themes
```

GNOME 也能用 Fcitx5，但换不了候选窗主题，所以 GNOME 推荐 IBus
