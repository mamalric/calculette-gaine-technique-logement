"""Assemble les relevés des avis techniques (docs/releves/*.json) en src/avis_techniques.js.

Chaque relevé a été fait page par page sur l'avis technique de la bibliothèque (voir le champ
"doutes" de chaque fichier). Ne pas modifier src/avis_techniques.js à la main : corriger le relevé
puis relancer ce script.

    python tests/assembler_avis.py
"""
import json
import pathlib
import sys

RACINE = pathlib.Path(__file__).resolve().parent.parent
SOURCE = RACINE / "docs" / "releves"
CIBLE = RACINE / "src" / "avis_techniques.js"


def charger():
    liste = []
    for f in sorted(SOURCE.glob("*.json")):
        d = json.loads(f.read_text(encoding="utf-8"))
        if not d.get("collectif", True) or not d.get("systemes"):
            print(f"écarté (hors collectif ou sans système) : {f.name}")
            continue
        # Un avis dont aucun système n'est une VMC hygroréglable au sens du CPT 3827_V1 (ventilation
        # naturelle ou hybride, méthode propre au titulaire) n'est pas proposé au choix.
        if all(s.get("type") == "autre" for s in d["systemes"]):
            print(f"écarté (pas une VMC hygroréglable calculée selon le CPT) : {f.name}")
            continue
        for s in d["systemes"]:
            for ligne in s.get("lignes", []):
                for col, b in ligne.get("bouches", {}).items():
                    if col not in s.get("colonnes", {}):
                        print(f"  {f.name} / {s['nom']} : colonne {col!r} absente de la liste des colonnes", file=sys.stderr)
        liste.append(d)
    # ordre d'affichage : titulaire puis procédé
    liste.sort(key=lambda d: (d.get("procede", "").lower()))
    return liste


def main():
    liste = charger()
    entete = ("/* Avis techniques de VMC simple flux hygroréglable pour l'habitat collectif : débits de\n"
              "   dimensionnement par bouche (Qmini, Qmf, QMf) relevés dans leur annexe, page par page.\n"
              "   Fichier généré par tests/assembler_avis.py depuis docs/releves/*.json : ne pas le modifier\n"
              "   à la main. */\n")
    corps = json.dumps({"liste": liste}, ensure_ascii=False, indent=1)
    js = (entete + "(function (racine) {\n  \"use strict\";\n  const A = " + corps + ";\n"
          "  if (typeof module !== \"undefined\" && module.exports) module.exports = A;\n"
          "  else racine.AVIS_TECHNIQUES = A;\n"
          "})(typeof window !== \"undefined\" ? window : this);\n")
    CIBLE.write_text(js, encoding="utf-8", newline="\n")
    print(f"{len(liste)} avis techniques assemblés dans {CIBLE.relative_to(RACINE)}")


if __name__ == "__main__":
    main()
