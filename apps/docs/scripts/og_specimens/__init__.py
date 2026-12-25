"""Registry of bespoke Sunbeam OG card builders for all 68 unique documentation routes."""

from __future__ import annotations

from typing import Callable, Dict

from .components_actions import ACTION_BUILDERS
from .components_display import DISPLAY_BUILDERS
from .components_forms import FORM_BUILDERS
from .components_nav import NAV_BUILDERS
from .components_overlays import OVERLAY_BUILDERS
from .foundations import FOUNDATION_BUILDERS
from .special import render_avatars, render_docs_index, render_home, render_icons

ComponentBuilder = Callable[[str, str, str, Dict[str, str]], str]

COMPONENT_BUILDERS: Dict[str, ComponentBuilder] = {
    **ACTION_BUILDERS,
    **FORM_BUILDERS,
    **OVERLAY_BUILDERS,
    **NAV_BUILDERS,
    **DISPLAY_BUILDERS,
}

__all__ = [
    "COMPONENT_BUILDERS",
    "FOUNDATION_BUILDERS",
    "render_avatars",
    "render_docs_index",
    "render_home",
    "render_icons",
]
