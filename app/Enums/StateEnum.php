<?php

namespace App\Enums;

enum StateEnum : string
{
    case NEW="Neuf";
    case USAGER="Usagé";
    case DEFECTUEUX="Neuf";
    case REP="En réparation";
    case SER="Hors service";
    case GOOD="En bon état";

}
