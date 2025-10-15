import { Image } from "expo-image";

interface BenefitFontType {
  typeFont: string;
  text: string;
}

export interface BenefitItem {
  item: BenefitFontType[];
}

export interface StructureType {
  isRecommended: boolean;
  title: string;
  icon: React.ReactNode;
  mounthCost: number;
  benefits: BenefitItem[];
  action?: () => void
}

export const structure: StructureType[] = [
  {
    isRecommended: false,
    title: "Plan en casa",
    icon: (
      <Image
        source={require("../assets/images/home_light.png")}
        alt="home"
        style={{ width: 56, height: 56 }}
      />
    ),
    mounthCost: 39,
    benefits: [
      {
        item: [
          {
            typeFont: "bold",
            text: "Médico general a domicilio ",
          },
          {
            typeFont: "regular",
            text: "por S/20 y medicinas cubiertas al 100%.",
          },
        ],
      },
      {
        item: [
          {
            typeFont: "bold",
            text: "Videoconsulta y ",
          },
          {
            typeFont: "regular",
            text: "orientación telefónica  al 100% en medicina general + pediatría.",
          },
        ]
      },
      {
        item: [
          {
            typeFont: "bold",
            text: "Indemnización",
          },
          {
            typeFont: "regular",
            text: " de S/300 en caso de hospitalización por más de un día.",
          },
        ]
      }
    ],
  },
  {
    isRecommended: true,
    title: "Plan en Casa y Clínica",
    icon: (
      <Image
        source={require("../assets/images/hospital_light.png")}
        alt="hospital"
        style={{ width: 56, height: 56 }}
      />
    ),
    mounthCost: 99,
    benefits: [
      {
        item: [
          {
            typeFont: "bold",
            text: "Consultas en clínica",
          },
          {
            typeFont: "regular",
            text: " para cualquier especialidad.",
          },
        ],
      },
      {
        item: [
          {
            typeFont: "bold",
            text: "Medicinas y exámenes",
          },
          {
            typeFont: "regular",
            text: " derivados cubiertos al 80%",
          },
        ]
      },
      {
        item: [
          {
            typeFont: "regular",
            text: "Atención médica en",
          },
          {
            typeFont: "bold",
            text: " más de 200 clínicas del país.",
          },
        ]
      }
    ],
  },
  {
    isRecommended: false,
    title: "Plan en Casa + Chequeo",
    icon: (
      <Image
        source={require("../assets/images/home_light.png")}
        alt="hospital2"
        style={{ width: 56, height: 56 }}
      />
    ),
    mounthCost: 49,
    benefits: [
      {
        item: [
          {
            typeFont: "bold",
            text: "Un Chequeo preventivo general",
          },
          {
            typeFont: "regular",
            text: " para cualquier especialidad.",
          },
        ],
      },
      {
        item: [
          {
            typeFont: "bold",
            text: "Medicinas y exámenes",
          },
          {
            typeFont: "regular",
            text: " de manera presencial o virtual.",
          },
        ]
      },
      {
        item: [
          {
            typeFont: "regular",
            text: "Acceso a",
          },
          {
            typeFont: "bold",
            text: "Vacunas",
          },
          {
            typeFont: "regular",
            text: "en el Programa del MINSA en centros privados. ",
          },
        ]
      }
    ],
  }
];
