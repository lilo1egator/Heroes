import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useHttp } from "../../hooks/http.hook";

import { v4 as uuidv4 } from 'uuid';
import { heroesCreate} from "../../actions";

import Spinner from '../spinner/Spinner';


const HeroesAddForm = () => {
    const {filters, filtersLoadingStatus} = useSelector(state => state.filters);

    const dispatch = useDispatch();
    const {request} = useHttp();

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [element, setElement] = useState('');

    const createHeroes = (e) => {
        e.preventDefault();

        const newHero = {
            id: uuidv4(),
            name: name,
            description: description,
            element: element
        }

        request("http://localhost:3001/heroes", "POST", JSON.stringify(newHero))
            .then(res => console.log(res, "Отправка успешна"))
            .then(dispatch(heroesCreate(newHero)))
            .catch(err => console.error(err))

        setName('')
        setDescription('')
        setElement('')
    }

    const renderFilters = () => {
        if (filtersLoadingStatus === "loading") {
            return <Spinner/>;
        } else if (filtersLoadingStatus === "error") {
            return <h5 className="text-center mt-5">Ошибка загрузки</h5>
        }

        
        if(filters && filters.length > 0) {
            return filters.map(({name, label}) => {
                if(name === 'all') return

                return <option value={name} key={name}>{label}</option>
            })
        }
    }

    return (
        <form className="border p-4 shadow-lg rounded" onSubmit={createHeroes} >
            <div className="mb-3">
                <label htmlFor="name" className="form-label fs-4">Имя нового героя</label>
                <input 
                    required
                    type="text" 
                    name="name" 
                    className="form-control" 
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)} 
                    placeholder="Как меня зовут?"/>
            </div>

            <div className="mb-3">
                <label htmlFor="text" className="form-label fs-4">Описание</label>
                <textarea
                    required
                    name="text" 
                    className="form-control" 
                    id="text" 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Что я умею?"
                    style={{"height": '130px'}}/>
            </div>

            <div className="mb-3">
                <label htmlFor="element" className="form-label">Выбрать элемент героя</label>
                <select 
                    required
                    className="form-select" 
                    id="element"
                    value={element} 
                    onChange={(e) => setElement(e.target.value)}
                    name="element">
                    <option value=''>Я владею элементом...</option>
                    {renderFilters()}
                </select>
            </div>

            <button type="submit" className="btn btn-primary">Создать</button>
        </form>
    )
}

export default HeroesAddForm;